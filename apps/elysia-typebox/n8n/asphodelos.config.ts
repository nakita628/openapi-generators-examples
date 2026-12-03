import { defineConfig } from 'asphodelos'

export default defineConfig({
  // n8n Public API 1.1.1, official OpenAPI spec:
  // https://github.com/n8n-io/n8n/blob/c370dac731d3b36fab68d930115aafe66eab81d4/packages/cli/src/public-api/v1/openapi.yml
  input: 'https://raw.githubusercontent.com/n8n-io/n8n/master/packages/cli/src/public-api/v1/openapi.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
