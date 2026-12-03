import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Medusa Storefront API 2.23.1, official OpenAPI spec:
  // https://github.com/medusajs/medusa/blob/6791517b41d3c8e1d39c6abd7763482a03f3a48d/www/apps/api-reference/specs/store/openapi.full.yaml
  input: 'https://raw.githubusercontent.com/medusajs/medusa/develop/www/apps/api-reference/specs/store/openapi.full.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
