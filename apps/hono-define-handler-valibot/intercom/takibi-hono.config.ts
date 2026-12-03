import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Intercom API 2.17, official OpenAPI spec:
  // https://github.com/intercom/Intercom-OpenAPI/blob/a01375844b6965fb83b6fa4347d4109df9d08806/descriptions/2.17/api.intercom.io.yaml
  input: 'https://raw.githubusercontent.com/intercom/Intercom-OpenAPI/main/descriptions/2.17/api.intercom.io.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
