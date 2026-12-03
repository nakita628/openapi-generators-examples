import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Hookdeck Admin REST API 1.0.0, official OpenAPI spec:
  // https://github.com/hookdeck/hookdeck-api-schema/blob/b1daf8b8f817f4e5d5f416e6ffb99e5a5caeee73/openapi.json
  input: 'https://raw.githubusercontent.com/hookdeck/hookdeck-api-schema/main/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
