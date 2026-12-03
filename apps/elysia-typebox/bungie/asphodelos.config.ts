import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Bungie.Net API 2.21.9, official OpenAPI spec:
  // https://github.com/bungie-net/api/blob/64a68bdfb2fbf57bd2fa6f75d6899d1240f4ca27/openapi.json
  input: 'https://raw.githubusercontent.com/bungie-net/api/master/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
