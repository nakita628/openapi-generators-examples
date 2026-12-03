import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Elasticsearch Request & Response Specification, official OpenAPI spec:
  // https://github.com/elastic/elasticsearch-specification/blob/4f251fed7cd97ded67acaf9dc52fa0a7d2de3a41/output/openapi/elasticsearch-openapi.json
  input: 'https://raw.githubusercontent.com/elastic/elasticsearch-specification/main/output/openapi/elasticsearch-openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
