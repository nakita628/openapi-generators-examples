import { defineConfig } from 'asphodelos'

export default defineConfig({
  // InfluxDB Cloud API Service 2.0.1, official OpenAPI spec:
  // https://github.com/influxdata/openapi/blob/82f330bdc60a7d15de54519cfc5fe33642f075ae/contracts/cloud.yml
  input: 'https://raw.githubusercontent.com/influxdata/openapi/master/contracts/cloud.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
