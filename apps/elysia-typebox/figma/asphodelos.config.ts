import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Figma API 0.47.0, official OpenAPI spec:
  // https://github.com/figma/rest-api-spec/blob/af027cd20aca8326a41115e4d15bbdf875158e81/openapi/openapi.yaml
  input: 'https://raw.githubusercontent.com/figma/rest-api-spec/main/openapi/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
