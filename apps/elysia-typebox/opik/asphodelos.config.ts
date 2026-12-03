import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Opik REST API 1.0.0, official OpenAPI spec:
  // https://github.com/comet-ml/opik/blob/d2dccbef8fae3d6f85ae74c6b498214e0a00934e/sdks/code_generation/fern/openapi/openapi.yaml
  input: 'https://raw.githubusercontent.com/comet-ml/opik/main/sdks/code_generation/fern/openapi/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
