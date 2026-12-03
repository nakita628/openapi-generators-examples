import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Superset v1, official OpenAPI spec:
  // https://github.com/apache/superset/blob/41f1a8260d85c1f91e1ae09c957d4161f6822e82/docs/static/resources/openapi.json
  input: 'https://raw.githubusercontent.com/apache/superset/master/docs/static/resources/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
