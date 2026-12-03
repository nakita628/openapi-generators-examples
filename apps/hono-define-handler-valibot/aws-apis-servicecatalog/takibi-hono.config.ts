import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Service Catalog 2015-12-10, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/servicecatalog/2015-12-10/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/servicecatalog/2015-12-10/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
