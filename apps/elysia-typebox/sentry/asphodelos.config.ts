import { defineConfig } from 'asphodelos'

export default defineConfig({
  // API Reference v0, official OpenAPI spec:
  // https://github.com/getsentry/sentry-api-schema/blob/d8e95f7f3c95b8aa5f60983f6f2239b71ac529d6/openapi-derefed.json
  input: 'https://raw.githubusercontent.com/getsentry/sentry-api-schema/main/openapi-derefed.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
