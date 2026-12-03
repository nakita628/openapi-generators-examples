import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Prometheus API 0.0.1-undefined, official OpenAPI spec:
  // https://github.com/prometheus/prometheus/blob/f211ea680fcdca5142b24b01c0983993478e2693/web/api/v1/testdata/openapi_3.1_golden.yaml
  input: 'https://raw.githubusercontent.com/prometheus/prometheus/main/web/api/v1/testdata/openapi_3.1_golden.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
