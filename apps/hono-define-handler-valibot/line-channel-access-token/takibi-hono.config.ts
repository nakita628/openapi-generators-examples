import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Channel Access Token API 0.0.1, official OpenAPI spec:
  // https://github.com/line/line-openapi/blob/967498a4e192914679ad0571d5845b29aa9755de/channel-access-token.yml
  input: 'https://raw.githubusercontent.com/line/line-openapi/main/channel-access-token.yml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
