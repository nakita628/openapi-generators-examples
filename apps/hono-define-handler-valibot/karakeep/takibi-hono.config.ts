import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Karakeep API 1.0.0, official OpenAPI spec:
  // https://github.com/karakeep-app/karakeep/blob/c95ec8a7264289e7fd021a286f4ffb109bf689fd/packages/open-api/karakeep-openapi-spec.json
  input: 'https://raw.githubusercontent.com/karakeep-app/karakeep/main/packages/open-api/karakeep-openapi-spec.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
