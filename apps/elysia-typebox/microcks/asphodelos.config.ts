import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Microcks API v1.7 1.7.1, official OpenAPI spec:
  // https://github.com/microcks/microcks/blob/055ab5e3980343a4c56bee0abfe76121765f8b95/api/microcks-openapi-v1.7.yaml
  input: 'https://raw.githubusercontent.com/microcks/microcks/master/api/microcks-openapi-v1.7.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
