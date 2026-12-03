import { defineConfig } from 'asphodelos'

export default defineConfig({
  // authentik 2027.2.0-rc1, official OpenAPI spec:
  // https://github.com/goauthentik/authentik/blob/3931139c2300b3e70a8ddaef2e9b693b45c25685/schema.yml
  input: 'https://raw.githubusercontent.com/goauthentik/authentik/main/schema.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
