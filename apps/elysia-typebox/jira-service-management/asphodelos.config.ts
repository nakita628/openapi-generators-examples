import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Service Management Public REST API 1001.0.0-SNAPSHOT-fdede1109e2d0cab741e6895506e4801abde54ad, official OpenAPI spec:
  // https://dac-static.atlassian.com/cloud/jira/service-desk/swagger.v3.json
  input: 'https://dac-static.atlassian.com/cloud/jira/service-desk/swagger.v3.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
