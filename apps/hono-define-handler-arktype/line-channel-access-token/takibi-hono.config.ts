import { defineConfig } from 'takibi-hono/config'

// Channel Access Token API 0.0.1, official OpenAPI spec:
// https://github.com/line/line-openapi/blob/967498a4e192914679ad0571d5845b29aa9755de/channel-access-token.yml
export default defineConfig({ input: 'https://raw.githubusercontent.com/line/line-openapi/main/channel-access-token.yml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
