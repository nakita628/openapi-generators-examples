import { defineConfig } from 'asphodelos'

export default defineConfig({
  // DeepL API Documentation 3.14.0, official OpenAPI spec:
  // https://github.com/DeepL/openapi/blob/2b5e50f83888960923bf7c842e75ef2dbf309e96/openapi.yaml
  input: 'https://raw.githubusercontent.com/DeepL/openapi/main/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
