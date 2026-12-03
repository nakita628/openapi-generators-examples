import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Audiobookshelf API 0.1.0, official OpenAPI spec:
  // https://github.com/advplyr/audiobookshelf/blob/69fa8d08d402f74ede43e1df5a48667a715b1371/docs/openapi.json
  input: 'https://raw.githubusercontent.com/advplyr/audiobookshelf/master/docs/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
