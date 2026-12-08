import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Registry API 0.0.1, official OpenAPI spec:
  // https://github.com/apigee/registry/blob/9a68b6d65c4047497d7782cd49c65fa655efdad9/openapi.yaml
  input: 'https://raw.githubusercontent.com/apigee/registry/main/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
