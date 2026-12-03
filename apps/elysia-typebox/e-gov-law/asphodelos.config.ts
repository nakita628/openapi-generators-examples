import { defineConfig } from 'asphodelos'

export default defineConfig({
  // 法令API Version 2 2.1.139, official OpenAPI spec:
  // https://laws.e-gov.go.jp/api/2/swagger-ui/lawapi-v2.yaml
  input: 'https://laws.e-gov.go.jp/api/2/swagger-ui/lawapi-v2.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
