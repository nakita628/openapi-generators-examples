import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Fly Machines API 1.0, official OpenAPI spec:
  // https://github.com/superfly/fly-openapi-sdk/blob/f0c59fb585f616492629684c3cd11456a49efb97/go/api/openapi.yaml
  input: 'https://raw.githubusercontent.com/superfly/fly-openapi-sdk/main/go/api/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
