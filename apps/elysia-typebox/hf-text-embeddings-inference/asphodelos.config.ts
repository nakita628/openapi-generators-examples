import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Text Embeddings Inference 1.10.0, official OpenAPI spec:
  // https://github.com/huggingface/text-embeddings-inference/blob/96053ddb5bb25d48283d0593597cf3b4a12e7bc5/docs/openapi.json
  input: 'https://raw.githubusercontent.com/huggingface/text-embeddings-inference/main/docs/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
