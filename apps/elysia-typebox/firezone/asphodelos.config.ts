import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Firezone API 1.0.0, official OpenAPI spec:
  // https://github.com/firezone/firezone/blob/0f4dedf9e09ad21d8386ebd0d1d6eed34cbc12f8/elixir/priv/static/openapi.json
  input: 'https://raw.githubusercontent.com/firezone/firezone/main/elixir/priv/static/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
