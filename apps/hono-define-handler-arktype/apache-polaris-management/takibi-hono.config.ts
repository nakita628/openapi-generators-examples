import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Polaris Management Service 0.0.1, official OpenAPI spec:
  // https://github.com/apache/polaris/blob/6622b62366899a12828bd93b6c5b601f25ab40de/spec/polaris-management-service.yml
  input: 'https://raw.githubusercontent.com/apache/polaris/main/spec/polaris-management-service.yml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
