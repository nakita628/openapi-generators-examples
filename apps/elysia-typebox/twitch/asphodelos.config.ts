import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Twitch API Swagger UI (Unofficial) helix, official OpenAPI spec:
  // https://github.com/DmitryScaletta/twitch-api-swagger/blob/4cac094089365655285267464d88d8d6e8c0eb97/openapi.json
  input: 'https://raw.githubusercontent.com/DmitryScaletta/twitch-api-swagger/main/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
