import { defineConfig } from 'asphodelos'

export default defineConfig({
  // CCF Sample Logging App 2.8.7, official OpenAPI spec:
  // https://github.com/microsoft/CCF/blob/7a814952150fb33789cac8e07e16b26777051321/doc/schemas/app_openapi.json
  input: 'https://raw.githubusercontent.com/microsoft/CCF/main/doc/schemas/app_openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
