import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Search API 1.0.0, official OpenAPI spec:
  // https://github.com/algolia/api-clients-automation/blob/50e7833c47aa6555f17d9b9a0b7e6ec8705cb873/specs/bundled/search.yml
  input: 'https://raw.githubusercontent.com/algolia/api-clients-automation/main/specs/bundled/search.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
