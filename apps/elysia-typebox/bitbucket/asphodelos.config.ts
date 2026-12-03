import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Bitbucket API 2.0, official OpenAPI spec:
  // https://developer.atlassian.com/cloud/bitbucket/swagger.v3.json
  input: 'https://developer.atlassian.com/cloud/bitbucket/swagger.v3.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
