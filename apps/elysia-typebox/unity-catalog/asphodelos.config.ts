import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Unity Catalog API 0.1, official OpenAPI spec:
  // https://github.com/unitycatalog/unitycatalog/blob/526d37efea3dc324bb0d651392d300c269ed1ebe/api/all.yaml
  input: 'https://raw.githubusercontent.com/unitycatalog/unitycatalog/main/api/all.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
