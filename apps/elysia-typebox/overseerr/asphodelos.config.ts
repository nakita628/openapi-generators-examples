import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Overseerr API 1.0.0, official OpenAPI spec:
  // https://github.com/sct/overseerr/blob/98ea135f2d370faba0362d259fccf51d8fd44a16/overseerr-api.yml
  input: 'https://raw.githubusercontent.com/sct/overseerr/develop/overseerr-api.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
