import { defineConfig } from 'asphodelos'

export default defineConfig({
  // CCF Public Node API 5.0.10, official OpenAPI spec:
  // https://github.com/microsoft/CCF/blob/5c17f9e1561819870da54ee2681c968e77a1d753/doc/schemas/node_openapi.json
  input: 'https://raw.githubusercontent.com/microsoft/CCF/main/doc/schemas/node_openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
