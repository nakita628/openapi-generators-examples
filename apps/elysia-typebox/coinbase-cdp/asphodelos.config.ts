import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Coinbase Developer Platform APIs 2.0.0, official OpenAPI spec:
  // https://github.com/coinbase/cdp-sdk/blob/b770a97747201919ccab47aeae5fd9ec2d0a3212/openapi.yaml
  input: 'https://raw.githubusercontent.com/coinbase/cdp-sdk/main/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
