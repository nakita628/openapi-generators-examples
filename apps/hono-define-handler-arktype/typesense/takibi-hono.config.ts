import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Typesense API 30.2, official OpenAPI spec:
  // https://github.com/typesense/typesense-api-spec/blob/b9fb8c1083316e5efb4b2425d6804f8b68b36832/openapi.yml
  input: 'https://raw.githubusercontent.com/typesense/typesense-api-spec/master/openapi.yml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
