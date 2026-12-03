import { defineConfig } from 'asphodelos'

export default defineConfig({
  // NGINX Controller Analytics REST API v1, official OpenAPI spec:
  // https://github.com/nginx/documentation/blob/da3e1310ead7b156c88a59e0ea8d29018d0e624d/static/nginx-controller/api/reference/ctlr-analytics-openapi.json
  input: 'https://raw.githubusercontent.com/nginx/documentation/main/static/nginx-controller/api/reference/ctlr-analytics-openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
