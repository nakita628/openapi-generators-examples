import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Netdata API v1-rolling, official OpenAPI spec:
  // https://github.com/netdata/netdata/blob/8e7c377d5fdbb4aece65893c00c020e05436df19/src/web/api/netdata-swagger.yaml
  input: 'https://raw.githubusercontent.com/netdata/netdata/master/src/web/api/netdata-swagger.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
