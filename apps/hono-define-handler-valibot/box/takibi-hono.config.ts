import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Box Platform API 2024.0, official OpenAPI spec:
  // https://github.com/box/box-openapi/blob/6bacaf55a34eee0000635ae3f03b02248f3cec58/openapi.json
  input: 'https://raw.githubusercontent.com/box/box-openapi/main/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
