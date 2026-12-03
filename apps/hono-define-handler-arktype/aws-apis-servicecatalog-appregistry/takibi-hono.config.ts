import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Service Catalog App Registry 2020-06-24, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/servicecatalog-appregistry/2020-06-24/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/servicecatalog-appregistry/2020-06-24/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
