import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Homer Next-Gen API 4.0.2-draft, official OpenAPI spec:
  // https://github.com/sipcapture/homer/blob/e4d2c5163a6b3fc611be9ffff94a7bc5537f7d80/docs/openapi.yaml
  input: 'https://raw.githubusercontent.com/sipcapture/homer/homer11/docs/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
