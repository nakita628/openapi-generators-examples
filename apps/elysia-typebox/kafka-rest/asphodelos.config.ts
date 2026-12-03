import { defineConfig } from 'asphodelos'

export default defineConfig({
  // REST Admin API 3.0.0, official OpenAPI spec:
  // https://github.com/confluentinc/kafka-rest/blob/33220887a3543b5187401ebb41cdfa4e6bcbd4d3/api/v3/openapi.yaml
  input: 'https://raw.githubusercontent.com/confluentinc/kafka-rest/master/api/v3/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
