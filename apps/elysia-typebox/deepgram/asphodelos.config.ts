import { defineConfig } from 'asphodelos'

export default defineConfig({
  // REST API 1.0.0, official OpenAPI spec:
  // https://github.com/deepgram/deepgram-api-specs/blob/1255c7a0250104e89a6de9c9d1109213858c1c77/openapi.yml
  input: 'https://raw.githubusercontent.com/deepgram/deepgram-api-specs/main/openapi.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
