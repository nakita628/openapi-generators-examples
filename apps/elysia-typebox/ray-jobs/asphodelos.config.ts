import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Ray Jobs API 4.0.0, official OpenAPI spec:
  // https://github.com/ray-project/ray/blob/6a8a764ffccb0a4389c76824d9fe43263d7c1707/doc/source/cluster/running-applications/job-submission/openapi.yml
  input: 'https://raw.githubusercontent.com/ray-project/ray/master/doc/source/cluster/running-applications/job-submission/openapi.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
