import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Eth Beacon Node API Dev - Ethereum Proof-of-Stake Consensus Specification v1.7.0-beta.3, official OpenAPI spec:
  // https://github.com/ethereum/beacon-APIs/blob/9341b5ce809aeff0d62ca3bbdd3f591fe020238a/beacon-node-oapi.yaml
  input: 'https://raw.githubusercontent.com/ethereum/beacon-APIs/master/beacon-node-oapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
