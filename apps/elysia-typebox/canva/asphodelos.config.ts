import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Canva REST APIs 2024-06-18, official OpenAPI spec:
  // https://github.com/canva-sdks/canva-connect-api-starter-kit/blob/0491ec87a65c016293410a7f6e136268d9d66d80/openapi/spec.yml
  input: 'https://raw.githubusercontent.com/canva-sdks/canva-connect-api-starter-kit/main/openapi/spec.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
