import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Velo Payments APIs 2.34.63, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/velopayments.com/2.34.63/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/velopayments.com/2.34.63/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
