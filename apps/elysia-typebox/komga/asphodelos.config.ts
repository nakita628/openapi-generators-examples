import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Komga API 1.30.2, official OpenAPI spec:
  // https://github.com/gotson/komga/blob/7d089308e120b39adcb6aca1a50f19bb41494a76/komga/docs/openapi.json
  input: 'https://raw.githubusercontent.com/gotson/komga/master/komga/docs/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
