import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Firecrawl API v2, official OpenAPI spec:
  // https://github.com/firecrawl/firecrawl/blob/6e271214211ef7a9f248f64326ee169475955d79/apps/elixir-sdk/openapi.json
  input: 'https://raw.githubusercontent.com/firecrawl/firecrawl/main/apps/elixir-sdk/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
