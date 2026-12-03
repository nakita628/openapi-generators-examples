import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // freee会計 API v1.0, official OpenAPI spec:
  // https://github.com/freee/freee-api-schema/blob/0f61528c2dceb5c14e4fb84f0fa377550da0156d/v2020_06_15/open-api-3/api-schema.json
  input: 'https://raw.githubusercontent.com/freee/freee-api-schema/master/v2020_06_15/open-api-3/api-schema.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
