import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Arize-Phoenix REST API 1.0, official OpenAPI spec:
  // https://github.com/Arize-ai/phoenix/blob/07afc3e7f3f8adbfa52b826aa5b701bb1792d5eb/schemas/openapi.json
  input: 'https://raw.githubusercontent.com/Arize-ai/phoenix/main/schemas/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
