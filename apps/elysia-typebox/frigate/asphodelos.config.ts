import { defineConfig } from 'asphodelos'

export default defineConfig({
  // 0.1.0, official OpenAPI spec:
  // https://github.com/blakeblackshear/frigate/blob/31038a9e14a61821420934ca8615c4f037bad21c/docs/static/frigate-api.yaml
  input: 'https://raw.githubusercontent.com/blakeblackshear/frigate/dev/docs/static/frigate-api.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
