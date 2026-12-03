import { defineConfig } from 'asphodelos'

export default defineConfig({
  // LIFF server API 1.0.0, official OpenAPI spec:
  // https://github.com/line/line-openapi/blob/967498a4e192914679ad0571d5845b29aa9755de/liff.yml
  input: 'https://raw.githubusercontent.com/line/line-openapi/main/liff.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
