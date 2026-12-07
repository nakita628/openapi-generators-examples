import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Text Embeddings Inference 1.10.1, official OpenAPI spec:
  // https://github.com/huggingface/text-embeddings-inference/blob/e5bae877d23aa17f2f5d44717efb0a7c72e7de44/docs/openapi.json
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
