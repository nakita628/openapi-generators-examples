import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Pi-hole API 6.0, official OpenAPI spec:
  // https://github.com/pi-hole/FTL/blob/2a0fcb7421d84d065f4501eb226d2775d3767011/src/api/docs/content/specs/main.yaml
  input: 'https://raw.githubusercontent.com/pi-hole/FTL/master/src/api/docs/content/specs/main.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
