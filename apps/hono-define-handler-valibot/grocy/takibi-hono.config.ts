import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Grocy REST API xxx, official OpenAPI spec:
  // https://github.com/grocy/grocy/blob/9c5de03ff3a9dbbc010f11a58a1ea088d93004f1/grocy.openapi.json
  input: 'https://raw.githubusercontent.com/grocy/grocy/master/grocy.openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
