import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Martin 2.1.0, official OpenAPI spec:
  // https://github.com/maplibre/martin/blob/59021f43408b7f4a31c968c1e68b4451cef4232c/crates/martin/openapi.json
  input: 'https://raw.githubusercontent.com/maplibre/martin/main/crates/martin/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
