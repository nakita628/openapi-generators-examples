import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Content Management 1.0.0, official OpenAPI spec:
  // https://github.com/RocketChat/Rocket.Chat-Open-API/blob/f28b1e8f782837438914363186730ef4da0b5389/content-management.yaml
  input: 'https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/content-management.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
