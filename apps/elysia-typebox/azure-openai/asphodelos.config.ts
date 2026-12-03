import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Azure OpenAI Service API 2023-03-15-preview, official OpenAPI spec:
  // https://github.com/microsoft/AzureOpenAI-with-APIM/blob/1c4d671ad8e17f51a8c88e15c1748c79bf0638f3/api_definitions/AzureOpenAI_OpenAPI.json
  input: 'https://raw.githubusercontent.com/microsoft/AzureOpenAI-with-APIM/main/api_definitions/AzureOpenAI_OpenAPI.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
