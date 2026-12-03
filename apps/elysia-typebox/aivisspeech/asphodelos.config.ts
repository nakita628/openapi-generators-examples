import { defineConfig } from 'asphodelos'

export default defineConfig({
  // AivisSpeech Engine latest, official OpenAPI spec:
  // https://github.com/Aivis-Project/AivisSpeech/blob/77a3675f7b76865cfa0253ac30f41ef1dd822e27/openapi.json
  input: 'https://raw.githubusercontent.com/Aivis-Project/AivisSpeech/master/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
