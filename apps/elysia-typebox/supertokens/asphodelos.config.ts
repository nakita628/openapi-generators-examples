import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Core Driver Interface 5.2.0, official OpenAPI spec:
  // https://github.com/supertokens/core-driver-interface/blob/7d6da70ed644b10a1f65ba4b127f45a3e3d3e47c/api_spec.yaml
  input: 'https://raw.githubusercontent.com/supertokens/core-driver-interface/master/api_spec.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
