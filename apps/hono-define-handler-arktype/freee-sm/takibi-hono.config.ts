import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // freee販売 API 2026-02-16, official OpenAPI spec:
  // https://github.com/freee/freee-api-schema/blob/0f61528c2dceb5c14e4fb84f0fa377550da0156d/sm/open-api-3/api-schema.yml
  input: 'https://raw.githubusercontent.com/freee/freee-api-schema/master/sm/open-api-3/api-schema.yml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
