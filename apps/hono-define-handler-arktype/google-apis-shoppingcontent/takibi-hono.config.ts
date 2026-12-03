import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Content API for Shopping v2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/shoppingcontent/v2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/shoppingcontent/v2/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
