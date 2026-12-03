import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Svix API 1.1.1, official OpenAPI spec:
  // https://github.com/svix/svix-webhooks/blob/0f5365b17a9f090f5dfe76dacf2f53d83366dc59/server/openapi.json
  input: 'https://raw.githubusercontent.com/svix/svix-webhooks/main/server/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
