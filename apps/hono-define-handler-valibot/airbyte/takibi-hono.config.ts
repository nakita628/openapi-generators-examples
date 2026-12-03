import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Airbyte Configuration API 1.0.0, official OpenAPI spec:
  // https://github.com/airbytehq/airbyte-platform/blob/63d665f6442d2b821fe3ed2a33b209c1b4132da3/airbyte-api/server-api/src/main/openapi/config.yaml
  input: 'https://raw.githubusercontent.com/airbytehq/airbyte-platform/main/airbyte-api/server-api/src/main/openapi/config.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
