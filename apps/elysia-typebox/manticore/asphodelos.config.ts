import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Manticore Search Client 5.0.0, official OpenAPI spec:
  // https://github.com/manticoresoftware/openapi/blob/898ef4134263e6567038b93f9b285ffcb2c1c76e/manticore.yml
  input: 'https://raw.githubusercontent.com/manticoresoftware/openapi/master/manticore.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
