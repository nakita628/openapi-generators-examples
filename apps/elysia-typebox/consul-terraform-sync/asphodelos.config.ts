import { defineConfig } from 'asphodelos'

export default defineConfig({
  // CTS API 1.0.0, official OpenAPI spec:
  // https://github.com/hashicorp/consul-terraform-sync/blob/e91e8f073eef1522dbbf936aa038d3625246b55b/api/openapi.yaml
  input: 'https://raw.githubusercontent.com/hashicorp/consul-terraform-sync/main/api/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
