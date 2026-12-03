import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Daytona 1.0, official OpenAPI spec:
  // https://github.com/daytonaio/daytona/blob/1bd2f45e4e1d1e332bc9b6064bccbce021d4debd/libs/api-client-go/api/openapi.yaml
  input: 'https://raw.githubusercontent.com/daytonaio/daytona/v0.190.0/libs/api-client-go/api/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
