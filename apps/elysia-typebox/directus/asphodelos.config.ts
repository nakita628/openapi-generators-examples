import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Directus 10, official OpenAPI spec:
  // https://github.com/directus/directus/blob/d1ce52c68d5d14a1c1ed3000f95e707231de89ab/packages/specs/src/openapi.yaml
  input: 'https://raw.githubusercontent.com/directus/directus/main/packages/specs/src/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
