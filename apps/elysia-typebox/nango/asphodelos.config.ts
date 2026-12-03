import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Nango API 1.0.0, official OpenAPI spec:
  // https://github.com/NangoHQ/nango/blob/fb34879ca0725a473d78a6af6073e04a1214377a/docs/spec.yaml
  input: 'https://raw.githubusercontent.com/NangoHQ/nango/master/docs/spec.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
