import { defineConfig } from 'asphodelos'

export default defineConfig({
  // OpenCost API 1.0.0, official OpenAPI spec:
  // https://github.com/opencost/opencost/blob/daa5e9af821051b143cb4e7fe588df82be6877fe/docs/swagger.json
  input: 'https://raw.githubusercontent.com/opencost/opencost/develop/docs/swagger.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
