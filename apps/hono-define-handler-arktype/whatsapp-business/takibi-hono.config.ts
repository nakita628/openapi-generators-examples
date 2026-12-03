import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Meta Graph API - Application Connected Client Businesses v23.0, official OpenAPI spec:
  // https://github.com/facebook/openapi/blob/e96a1c9dbf240c2937b6a95920685230458e346b/business-messaging-api_v23.0.yaml
  input: 'https://raw.githubusercontent.com/facebook/openapi/main/business-messaging-api_v23.0.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
