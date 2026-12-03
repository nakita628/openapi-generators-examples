import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Discourse API Documentation latest, official OpenAPI spec:
  // https://github.com/discourse/discourse_api_docs/blob/31cb83e3994680f8201d318a6f35485d132f06d9/openapi.json
  input: 'https://raw.githubusercontent.com/discourse/discourse_api_docs/main/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
