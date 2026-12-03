import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Langfuse API 4, official OpenAPI spec:
  // https://github.com/langfuse/langfuse/blob/896d83e7f7b0887a54e6d3d7807ca5a2d1c6088e/web/public/generated/api/openapi.yml
  input: 'https://raw.githubusercontent.com/langfuse/langfuse/main/web/public/generated/api/openapi.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
