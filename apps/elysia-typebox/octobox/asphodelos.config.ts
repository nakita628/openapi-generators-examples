import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Octobox 1.0.0, official OpenAPI spec:
  // https://github.com/octobox/octobox/blob/1a51ed08060621c4f0a63b8a337ac9f2720bd5ed/openapi.yaml
  input: 'https://raw.githubusercontent.com/octobox/octobox/main/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
