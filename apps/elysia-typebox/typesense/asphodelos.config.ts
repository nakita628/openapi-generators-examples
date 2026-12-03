import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Typesense API 30.2, official OpenAPI spec:
  // https://github.com/typesense/typesense-api-spec/blob/b9fb8c1083316e5efb4b2425d6804f8b68b36832/openapi.yml
  input: 'https://raw.githubusercontent.com/typesense/typesense-api-spec/master/openapi.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
