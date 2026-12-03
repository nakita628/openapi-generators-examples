import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Data Plane 2.0, official OpenAPI spec:
  // https://github.com/kserve/open-inference-protocol/blob/d49cc23f89d709d87b210ef9449e273ae243984e/specification/protocol/open_inference_rest.yaml
  input: 'https://raw.githubusercontent.com/kserve/open-inference-protocol/main/specification/protocol/open_inference_rest.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
