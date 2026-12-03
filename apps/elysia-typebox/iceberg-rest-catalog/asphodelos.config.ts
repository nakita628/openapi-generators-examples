import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Apache Iceberg REST Catalog API 0.0.1, official OpenAPI spec:
  // https://github.com/apache/iceberg/blob/38b70fa3df73b3de3b34022896379e0c12a43476/open-api/rest-catalog-open-api.yaml
  input: 'https://raw.githubusercontent.com/apache/iceberg/main/open-api/rest-catalog-open-api.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
