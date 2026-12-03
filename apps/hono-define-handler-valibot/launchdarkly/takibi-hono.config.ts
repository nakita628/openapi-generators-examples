import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // LaunchDarkly REST API 2.0, official OpenAPI spec:
  // https://app.launchdarkly.com/api/v2/openapi.json
  input: 'https://app.launchdarkly.com/api/v2/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
