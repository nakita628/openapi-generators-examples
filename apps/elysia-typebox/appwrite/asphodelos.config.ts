import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Appwrite 1.7.4, official OpenAPI spec:
  // https://github.com/appwrite/appwrite/blob/a94d33649b86996837adb5a4c7fbcad32d659754/app/config/specs/open-api3-latest-server.json
  input: 'https://raw.githubusercontent.com/appwrite/appwrite/1.7.x/app/config/specs/open-api3-latest-server.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
