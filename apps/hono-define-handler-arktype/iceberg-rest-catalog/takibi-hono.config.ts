import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Apache Iceberg REST Catalog API 0.0.1, official OpenAPI spec:
  // https://github.com/apache/iceberg/blob/38b70fa3df73b3de3b34022896379e0c12a43476/open-api/rest-catalog-open-api.yaml
  input: 'https://raw.githubusercontent.com/apache/iceberg/main/open-api/rest-catalog-open-api.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
