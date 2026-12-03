import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Qdrant API master, official OpenAPI spec:
  // https://github.com/qdrant/qdrant/blob/0e7061a7ad2e0660ca7507ad154eb2e95e6f51c6/docs/redoc/master/openapi.json
  input: 'https://raw.githubusercontent.com/qdrant/qdrant/master/docs/redoc/master/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
