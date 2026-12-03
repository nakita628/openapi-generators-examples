import { defineConfig } from 'takibi-hono/config'

// Slack AI Plugin v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/slack.com/openai/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/slack.com/openai/v1/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
