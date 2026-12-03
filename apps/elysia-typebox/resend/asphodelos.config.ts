import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Resend 1.5.1, official OpenAPI spec:
  // https://github.com/resend/resend-openapi/blob/5ac8a5faa228424374675a9444054cd12aef1c0e/resend.yaml
  input: 'https://raw.githubusercontent.com/resend/resend-openapi/main/resend.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
