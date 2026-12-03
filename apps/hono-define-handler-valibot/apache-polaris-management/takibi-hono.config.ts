import { defineConfig } from 'takibi-hono/config'

// Polaris Management Service 0.0.1, official OpenAPI spec:
// https://github.com/apache/polaris/blob/6622b62366899a12828bd93b6c5b601f25ab40de/spec/polaris-management-service.yml
export default defineConfig({ input: 'https://raw.githubusercontent.com/apache/polaris/main/spec/polaris-management-service.yml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
