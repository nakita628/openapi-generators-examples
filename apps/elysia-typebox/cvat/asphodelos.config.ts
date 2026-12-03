import { defineConfig } from 'asphodelos'

export default defineConfig({
  // CVAT REST API 2.84.1, official OpenAPI spec:
  // https://github.com/cvat-ai/cvat/blob/36dc351bf3217997d778c1a0cce434f2754786ba/cvat/schema.yml
  input: 'https://raw.githubusercontent.com/cvat-ai/cvat/develop/cvat/schema.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
