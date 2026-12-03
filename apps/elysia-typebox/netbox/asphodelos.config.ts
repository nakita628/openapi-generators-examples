import { defineConfig } from 'asphodelos'

export default defineConfig({
  // NetBox REST API 4.7.6, official OpenAPI spec:
  // https://github.com/netbox-community/netbox/blob/b48ddec1ba2899db97cca9e703075e02caad92d9/contrib/openapi.json
  input: 'https://raw.githubusercontent.com/netbox-community/netbox/main/contrib/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
