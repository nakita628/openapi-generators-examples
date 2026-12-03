import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Pinterest REST API 5.32.0, official OpenAPI spec:
  // https://github.com/pinterest/api-description/blob/5c6c1fc9a6dbdee1df537f3f805f09262c496917/v5/openapi.yaml
  input: 'https://raw.githubusercontent.com/pinterest/api-description/main/v5/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
