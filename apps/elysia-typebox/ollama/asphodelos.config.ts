import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Ollama API 0.1.0, official OpenAPI spec:
  // https://github.com/ollama/ollama/blob/71716689cea7a39ea61fd0a27d4bb056c65ad001/docs/openapi.yaml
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
