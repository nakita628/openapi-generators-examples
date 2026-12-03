import { defineConfig } from 'asphodelos'

export default defineConfig({
  // HAProxy Data Plane API 3.4, official OpenAPI spec:
  // https://github.com/haproxytech/dataplaneapi/blob/44dc08ceb2cf4d0ed6bb88fa0e3ead29618d970d/specification/build/dataplane_spec.yaml
  input: 'https://raw.githubusercontent.com/haproxytech/dataplaneapi/master/specification/build/dataplane_spec.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
