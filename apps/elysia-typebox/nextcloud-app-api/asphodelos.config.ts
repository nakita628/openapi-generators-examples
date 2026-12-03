import { defineConfig } from 'asphodelos'

export default defineConfig({
  // app_api 0.0.1, official OpenAPI spec:
  // https://github.com/nextcloud/app_api/blob/6f5990aa1e56bd0dacaf5b6dc5fce5c03e4becca/openapi.json
  input: 'https://raw.githubusercontent.com/nextcloud/app_api/main/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
