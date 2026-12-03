import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Blockbook API 2.0.0-draft, official OpenAPI spec:
  // https://github.com/trezor/blockbook/blob/5c6ab95f0454139a9cddc99165ca18f09aa9e651/openapi.yaml
  input: 'https://raw.githubusercontent.com/trezor/blockbook/master/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
