import { defineConfig } from 'asphodelos'

export default defineConfig({
  // OGC API - Environmental Data Retrieval Standard 1.2.0, official OpenAPI spec:
  // https://github.com/opengeospatial/ogcapi-environmental-data-retrieval/blob/3e0a0016c53816008c56eed7b0ceacfdcba48ac5/core/standard/openapi/ogcapi-environmental-data-retrieval-1-oas30.yaml
  input: 'https://raw.githubusercontent.com/opengeospatial/ogcapi-environmental-data-retrieval/master/core/standard/openapi/ogcapi-environmental-data-retrieval-1-oas30.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
