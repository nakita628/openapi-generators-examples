import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Fire Financial Services Business API 1.0, official OpenAPI spec:
  // https://github.com/firefinancialservices/fire-business-api-openapi/blob/62c21f5ef4298af8587ddccb3825f4f983a1ce23/fire-business-api-v1.yaml
  input: 'https://raw.githubusercontent.com/firefinancialservices/fire-business-api-openapi/v2.0/fire-business-api-v1.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
