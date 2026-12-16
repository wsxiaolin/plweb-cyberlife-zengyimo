import fs from 'node:fs';

const baseURLValue = process.env.CYBERLIFE_API_BASE_URL?.trim();
const apiKey = process.env.CYBERLIFE_API_KEY;
const model = process.env.CYBERLIFE_MODEL?.trim();

if (!baseURLValue || !apiKey || !model) {
  console.error('CyberLife provider requires CYBERLIFE_API_BASE_URL, CYBERLIFE_API_KEY, and CYBERLIFE_MODEL.');
  process.exit(2);
}

let baseURL;
try {
  baseURL = new URL(baseURLValue);
} catch {
  console.error('CYBERLIFE_API_BASE_URL must be a valid HTTP(S) URL.');
  process.exit(2);
}
if (!['http:', 'https:'].includes(baseURL.protocol) || !baseURL.hostname || baseURL.username || baseURL.password || baseURL.search || baseURL.hash) {
  console.error('CYBERLIFE_API_BASE_URL must be a valid HTTP(S) base URL without credentials, query, or fragment.');
  process.exit(2);
}
if (!/^[A-Za-z0-9._-]+$/.test(model)) {
  console.error('CYBERLIFE_MODEL contains unsupported characters.');
  process.exit(2);
}

fs.writeFileSync('opencode.json', JSON.stringify({
  $schema: 'https://opencode.ai/config.json',
  providers: {
    cyberlife: {
      name: 'CyberLife OpenAI Responses',
      env: ['CYBERLIFE_API_KEY'],
      package: '@opencode/ai/providers/openai-compatible/responses',
      settings: { baseURL: baseURL.toString().replace(/\/$/, '') },
      models: { [model]: { name: model } },
    },
  },
}, null, 2) + '\n');
