import { defineConfig } from 'takibi-hono/config'

// Slack Web API 1.7.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/slack.com/1.7.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/slack.com/1.7.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
