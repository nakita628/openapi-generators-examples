import { defineConfig } from 'asphodelos'

// OpenAI API 2.3.0, official OpenAPI spec:
// https://github.com/openai/openai-openapi/blob/b5670078671a665ea4dbfea3d61c9053efd7f339/openapi.yaml
export default defineConfig({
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
