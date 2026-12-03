import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // MCP Gateway Mangement API 2.0.0, official OpenAPI spec:
  // https://github.com/microsoft/mcp-gateway/blob/0d24d9952de17563f231b7b0501ed595a98f7de9/openapi/mcp-gateway.openapi.json
  input: 'https://raw.githubusercontent.com/microsoft/mcp-gateway/main/openapi/mcp-gateway.openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
