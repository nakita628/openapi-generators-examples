import { defineConfig } from 'takibi-hono/config'

// AWS Service Catalog 2015-12-10, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/servicecatalog/2015-12-10/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/servicecatalog/2015-12-10/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
