import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // freee人事労務 API 2022-02-01, official OpenAPI spec:
  // https://github.com/freee/freee-api-schema/blob/0f61528c2dceb5c14e4fb84f0fa377550da0156d/hr/open-api-3/api-schema.json
  input: 'https://raw.githubusercontent.com/freee/freee-api-schema/master/hr/open-api-3/api-schema.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
