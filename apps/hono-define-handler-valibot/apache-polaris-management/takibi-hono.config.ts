import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Polaris Management Service 0.0.1, official OpenAPI spec:
  // https://github.com/apache/polaris/blob/1c153e258998c8a1c61e5a3d0540efd7459de1fb/spec/polaris-management-service.yml
  input: 'https://raw.githubusercontent.com/apache/polaris/main/spec/polaris-management-service.yml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
