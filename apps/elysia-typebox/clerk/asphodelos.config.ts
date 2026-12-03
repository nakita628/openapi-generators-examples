import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Clerk Backend API 2025-04-10, official OpenAPI spec:
  // https://github.com/clerk/openapi-specs/blob/9c342c94266d22ec37cffb3dd5f099326e30f1a4/bapi/2025-04-10.yml
  input: 'https://raw.githubusercontent.com/clerk/openapi-specs/main/bapi/2025-04-10.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
