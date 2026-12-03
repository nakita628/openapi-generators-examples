import { defineConfig } from 'asphodelos'

export default defineConfig({
  // AdGuard Home 1.0.0, official OpenAPI spec:
  // https://github.com/AdguardTeam/AdGuardHome/blob/ab8364d022eda9e07eaa4b32fbacd418aab3207a/openapi/openapi.yaml
  input: 'https://raw.githubusercontent.com/AdguardTeam/AdGuardHome/master/openapi/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
