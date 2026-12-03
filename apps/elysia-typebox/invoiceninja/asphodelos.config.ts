import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Invoice Ninja API Reference. 5.14.0, official OpenAPI spec:
  // https://github.com/invoiceninja/invoiceninja/blob/40a67c46068791a36990b208e1f189a3cf83e392/openapi/api-docs.yaml
  input: 'https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5-stable/openapi/api-docs.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
