import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Metal API 1.0.0, official OpenAPI spec:
  // https://github.com/equinix-labs/metal-go/blob/c497ae5e8a10e39ce251d7b446c7bdf983695af9/api/openapi.yaml
  input: 'https://raw.githubusercontent.com/equinix-labs/metal-go/v0.30.0/api/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
