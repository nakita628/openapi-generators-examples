import { defineConfig } from 'asphodelos'

export default defineConfig({
  // OpenAI API 2.3.0, official OpenAPI spec:
  // https://github.com/openai/openai-openapi/blob/ae233e02e5dcfcefb434cc3b55b5749e28b4c005/openapi.yaml
  input: 'https://raw.githubusercontent.com/openai/openai-openapi/main/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
