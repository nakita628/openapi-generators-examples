import { defineConfig } from 'asphodelos'

export default defineConfig({
  // getBible JSON API v2, official OpenAPI spec:
  // https://github.com/getbible/v2/blob/58ccb95982059a3aae36ebde2a84b99fa34742ab/openapi.json
  input: 'https://raw.githubusercontent.com/getbible/v2/master/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
