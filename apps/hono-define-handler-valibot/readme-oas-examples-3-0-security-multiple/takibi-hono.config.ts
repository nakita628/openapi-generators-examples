import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Support for cases where multiple alternate security types (AND, OR, AND OR) are listed 1.0.0, official OpenAPI spec:
  // https://github.com/readmeio/oas-examples/blob/060d4ffbbe63003f923c8cd7268ee39a495cf21f/3.0/yaml/security-multiple.yaml
  input: 'https://raw.githubusercontent.com/readmeio/oas-examples/main/3.0/yaml/security-multiple.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
