import { defineConfig } from 'asphodelos'

export default defineConfig({
  // MongoDB Atlas Administration API 2.0, official OpenAPI spec:
  // https://github.com/mongodb/openapi/blob/4ab13ef3d340a1fb2c3be4d22bbeaed8139c56e5/openapi/v2.yaml
  input: 'https://raw.githubusercontent.com/mongodb/openapi/main/openapi/v2.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
