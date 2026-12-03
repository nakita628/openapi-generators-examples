import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Knock Management API (mAPI) 1.0, official OpenAPI spec:
  // https://github.com/knocklabs/docs/blob/9fe5a87aa6a801a1a6604596891b4a5bce5738a0/data/specs/mapi/openapi.yml
  input: 'https://raw.githubusercontent.com/knocklabs/docs/main/data/specs/mapi/openapi.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
