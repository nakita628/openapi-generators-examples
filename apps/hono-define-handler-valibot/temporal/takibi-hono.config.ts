import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // 0.0.1, official OpenAPI spec:
  // https://github.com/temporalio/api/blob/8e0453c3a17693d7abb78853c3ccccf0c632e782/openapi/openapiv3.yaml
  input: 'https://raw.githubusercontent.com/temporalio/api/master/openapi/openapiv3.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
