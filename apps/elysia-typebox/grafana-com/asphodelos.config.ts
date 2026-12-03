import { defineConfig } from 'asphodelos'

export default defineConfig({
  // GCOM API public, official OpenAPI spec:
  // https://github.com/grafana/grafana-com-public-clients/blob/f888d862b950969d5063fc265a81d3208f4de42e/go/gcom/api/openapi.yaml
  input: 'https://raw.githubusercontent.com/grafana/grafana-com-public-clients/main/go/gcom/api/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
