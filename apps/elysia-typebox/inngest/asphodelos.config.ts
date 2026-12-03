import { defineConfig } from 'asphodelos'

export default defineConfig({
  // API v1 1.0, official OpenAPI spec:
  // https://github.com/inngest/inngest/blob/702847a5ed5518519e4cd8048d68a722d22e4f32/docs/openapi/v3/api/v1/spec.yaml
  input: 'https://raw.githubusercontent.com/inngest/inngest/main/docs/openapi/v3/api/v1/spec.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
