import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Meta Graph API - Application Connected Client Businesses v23.0, official OpenAPI spec:
  // https://github.com/facebook/openapi/blob/e96a1c9dbf240c2937b6a95920685230458e346b/business-messaging-api_v23.0.yaml
  input: 'https://raw.githubusercontent.com/facebook/openapi/main/business-messaging-api_v23.0.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
