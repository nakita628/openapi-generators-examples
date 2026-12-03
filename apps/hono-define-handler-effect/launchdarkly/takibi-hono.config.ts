import { defineConfig } from 'takibi-hono/config'

// LaunchDarkly REST API 2.0, official OpenAPI spec:
// https://app.launchdarkly.com/api/v2/openapi.json
export default defineConfig({ input: 'https://app.launchdarkly.com/api/v2/openapi.json', schema: 'effect', defineHandler: { output: 'src/routes.ts', template: true } })
