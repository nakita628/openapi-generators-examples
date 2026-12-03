import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Ollama API 0.1.0, official OpenAPI spec:
  // https://github.com/ollama/ollama/blob/abd187bdc55a9e6ebaf96fa0c6e142efd21a769d/docs/openapi.yaml
  input: 'https://raw.githubusercontent.com/ollama/ollama/main/docs/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
