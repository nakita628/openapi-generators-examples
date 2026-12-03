import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // freee請求書 API v1, official OpenAPI spec:
  // https://github.com/freee/freee-api-schema/blob/0f61528c2dceb5c14e4fb84f0fa377550da0156d/iv/open-api-3/api-schema.yml
  input: 'https://raw.githubusercontent.com/freee/freee-api-schema/master/iv/open-api-3/api-schema.yml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
