import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Mollie API 1.0.0, official OpenAPI spec:
  // https://github.com/mollie/openapi/blob/39fb7b30034d004cd4ac800e5326db6ef01a93ce/specs.yaml
  input: 'https://raw.githubusercontent.com/mollie/openapi/main/specs.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
