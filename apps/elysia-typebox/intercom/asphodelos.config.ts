import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Intercom API 2.17, official OpenAPI spec:
  // https://github.com/intercom/Intercom-OpenAPI/blob/a01375844b6965fb83b6fa4347d4109df9d08806/descriptions/2.17/api.intercom.io.yaml
  input: 'https://raw.githubusercontent.com/intercom/Intercom-OpenAPI/main/descriptions/2.17/api.intercom.io.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
