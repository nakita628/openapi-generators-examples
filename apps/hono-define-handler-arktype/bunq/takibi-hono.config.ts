import { defineConfig } from 'takibi-hono/config'

// bunq API 1.0, official OpenAPI spec:
// https://github.com/bunq/doc/blob/da80428ebcb5473a37af49e1d95a63bfde4e2d65/swagger.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/bunq/doc/master/swagger.json', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
