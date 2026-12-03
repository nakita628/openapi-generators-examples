import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Paddle API 1.0, official OpenAPI spec:
  // https://github.com/PaddleHQ/paddle-openapi/blob/c8207382fa0fa660620a02a23a6a2806ae8894fb/v1/openapi.yaml
  input: 'https://raw.githubusercontent.com/PaddleHQ/paddle-openapi/main/v1/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
