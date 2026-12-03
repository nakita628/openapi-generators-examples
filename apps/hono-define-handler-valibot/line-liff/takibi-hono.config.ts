import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // LIFF server API 1.0.0, official OpenAPI spec:
  // https://github.com/line/line-openapi/blob/967498a4e192914679ad0571d5845b29aa9755de/liff.yml
  input: 'https://raw.githubusercontent.com/line/line-openapi/main/liff.yml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
