import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Elasticsearch Request & Response Specification, official OpenAPI spec:
  // https://github.com/elastic/elasticsearch-specification/blob/4f251fed7cd97ded67acaf9dc52fa0a7d2de3a41/output/openapi/elasticsearch-openapi.json
  input: 'https://raw.githubusercontent.com/elastic/elasticsearch-specification/main/output/openapi/elasticsearch-openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
