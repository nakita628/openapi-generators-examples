import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Lago API documentation 1.57.0, official OpenAPI spec:
  // https://github.com/getlago/lago-openapi/blob/23434a77ea80f9ab8e7c0bb7f29c167fd742e877/openapi.yaml
  input: 'https://raw.githubusercontent.com/getlago/lago-openapi/main/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
