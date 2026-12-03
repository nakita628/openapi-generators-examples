import { defineConfig } from 'asphodelos'

export default defineConfig({
  // ♾️ Infinity - Embedding Inference Server 0.0.78, official OpenAPI spec:
  // https://github.com/michaelfeil/infinity/blob/f42e8bf477b17da00333f2864d23a531d517fb25/docs/assets/openapi.json
  input: 'https://raw.githubusercontent.com/michaelfeil/infinity/main/docs/assets/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
