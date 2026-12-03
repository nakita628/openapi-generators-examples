import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Zulip REST API 1.0.0, official OpenAPI spec:
  // https://github.com/zulip/zulip/blob/cc4aa708846ae3ecabb57449e57ad08860986a12/zerver/openapi/zulip.yaml
  input: 'https://raw.githubusercontent.com/zulip/zulip/main/zerver/openapi/zulip.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
