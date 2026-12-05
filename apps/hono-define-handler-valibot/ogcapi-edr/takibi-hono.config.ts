import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // OGC API - Environmental Data Retrieval Standard 1.2.0, official OpenAPI spec:
  // https://github.com/opengeospatial/ogcapi-environmental-data-retrieval/blob/3e0a0016c53816008c56eed7b0ceacfdcba48ac5/core/standard/openapi/ogcapi-environmental-data-retrieval-1-oas30.yaml
  input: 'https://raw.githubusercontent.com/opengeospatial/ogcapi-environmental-data-retrieval/master/core/standard/openapi/ogcapi-environmental-data-retrieval-1-oas30.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
