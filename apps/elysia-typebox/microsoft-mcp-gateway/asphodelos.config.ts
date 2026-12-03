import { defineConfig } from 'asphodelos'

export default defineConfig({
  // MCP Gateway Mangement API 2.0.0, official OpenAPI spec:
  // https://github.com/microsoft/mcp-gateway/blob/0d24d9952de17563f231b7b0501ed595a98f7de9/openapi/mcp-gateway.openapi.json
  input: 'https://raw.githubusercontent.com/microsoft/mcp-gateway/main/openapi/mcp-gateway.openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
