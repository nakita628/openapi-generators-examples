import { defineConfig } from 'asphodelos'

export default defineConfig({
  // bunq API 1.0, official OpenAPI spec:
  // https://github.com/bunq/doc/blob/da80428ebcb5473a37af49e1d95a63bfde4e2d65/swagger.json
  input: 'https://raw.githubusercontent.com/bunq/doc/master/swagger.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
