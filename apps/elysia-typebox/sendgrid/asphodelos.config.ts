import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Twilio SendGrid Mail API 1.0.0, official OpenAPI spec:
  // https://github.com/twilio/sendgrid-oai/blob/51a0dee5a218634f0775cdc589e3d728136674de/spec/json/tsg_mail_v3.json
  input: 'https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/json/tsg_mail_v3.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
