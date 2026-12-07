import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Polaris Management Service 0.0.1, official OpenAPI spec:
  // https://github.com/apache/polaris/blob/113cbf18808b0f6d6b0f2c2d3c7516eca2a5a728/spec/polaris-management-service.yml
  input: 'https://raw.githubusercontent.com/apache/polaris/main/spec/polaris-management-service.yml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
