import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Webhook Type Definition 1.0.0, official OpenAPI spec:
  // https://github.com/line/line-openapi/blob/967498a4e192914679ad0571d5845b29aa9755de/webhook.yml
  input: 'https://raw.githubusercontent.com/line/line-openapi/main/webhook.yml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
