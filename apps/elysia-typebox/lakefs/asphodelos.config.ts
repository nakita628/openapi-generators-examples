import { defineConfig } from 'asphodelos'

export default defineConfig({
  // lakeFS API 1.0.0, official OpenAPI spec:
  // https://github.com/treeverse/lakeFS/blob/a72e9e9a841043298520972da284cf378c402f06/api/swagger.yml
  input: 'https://raw.githubusercontent.com/treeverse/lakeFS/master/api/swagger.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
