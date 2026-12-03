import { defineConfig } from 'asphodelos'

export default defineConfig({
  // meilisearch 1.15.2, official OpenAPI spec:
  // https://github.com/meilisearch/open-api/blob/0b0b0fdbb9d5821ec018a3db2777986a231eec37/open-api.json
  input: 'https://raw.githubusercontent.com/meilisearch/open-api/main/open-api.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
