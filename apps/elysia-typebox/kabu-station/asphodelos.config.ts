import { defineConfig } from 'asphodelos'

export default defineConfig({
  // kabuステーションAPI 1.5, official OpenAPI spec:
  // https://github.com/kabucom/kabusapi/blob/89543902e6718eb8078aba324b781f64558e5d05/reference/kabu_STATION_API.yaml
  input: 'https://raw.githubusercontent.com/kabucom/kabusapi/master/reference/kabu_STATION_API.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
