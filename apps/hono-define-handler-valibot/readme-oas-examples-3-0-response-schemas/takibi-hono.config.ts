import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Responses with various schema formats 1.0, official OpenAPI spec:
  // https://github.com/readmeio/oas-examples/blob/060d4ffbbe63003f923c8cd7268ee39a495cf21f/3.0/yaml/response-schemas.yaml
  input: 'https://raw.githubusercontent.com/readmeio/oas-examples/main/3.0/yaml/response-schemas.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
