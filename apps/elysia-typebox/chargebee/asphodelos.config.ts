import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Chargebee API 2026-11-12.8ccf0f3db732eac5f7c79ffeda97bd8acdf9e0a7, official OpenAPI spec:
  // https://github.com/chargebee/openapi/blob/345a57f5a179bfafd2e186d8c2d02f7c133ac4a8/spec/chargebee_api_v2_pc_v2_spec.yaml
  input: 'https://raw.githubusercontent.com/chargebee/openapi/main/spec/chargebee_api_v2_pc_v2_spec.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
