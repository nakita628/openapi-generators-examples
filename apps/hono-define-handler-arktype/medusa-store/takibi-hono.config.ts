import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Medusa Storefront API 2.23.1, official OpenAPI spec:
  // https://github.com/medusajs/medusa/blob/6791517b41d3c8e1d39c6abd7763482a03f3a48d/www/apps/api-reference/specs/store/openapi.full.yaml
  input: 'https://raw.githubusercontent.com/medusajs/medusa/develop/www/apps/api-reference/specs/store/openapi.full.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
