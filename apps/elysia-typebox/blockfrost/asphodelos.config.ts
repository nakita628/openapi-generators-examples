import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Blockfrost.io ~ API Documentation 0.1.93, official OpenAPI spec:
  // https://github.com/blockfrost/openapi/blob/1d4d5d8bac8f0c641eea5c6f7b1f3fbbed8d1505/blockfrost-openapi.yaml
  input: 'https://raw.githubusercontent.com/blockfrost/openapi/master/blockfrost-openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
