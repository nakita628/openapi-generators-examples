import { defineConfig } from 'asphodelos'

export default defineConfig({
  // The Plaid API 2020-09-14_1.822.2, official OpenAPI spec:
  // https://github.com/plaid/plaid-openapi/blob/f1a83e1ff13066a8677747472d618faf29af8b91/2020-09-14.yml
  input: 'https://raw.githubusercontent.com/plaid/plaid-openapi/master/2020-09-14.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
