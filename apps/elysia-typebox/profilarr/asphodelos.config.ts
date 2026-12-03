import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Profilarr API 1.0.0, official OpenAPI spec:
  // https://github.com/Dictionarry-Hub/profilarr/blob/db69167b995cc60be277976dedebbd884a46eca7/src/lib/api/v1.openapi.json
  input: 'https://raw.githubusercontent.com/Dictionarry-Hub/profilarr/develop/src/lib/api/v1.openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
