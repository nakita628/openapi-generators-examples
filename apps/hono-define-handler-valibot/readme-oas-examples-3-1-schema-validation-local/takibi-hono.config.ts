import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Support for schema-local `$schema` declarations 1.0.0, official OpenAPI spec:
  // https://github.com/readmeio/oas-examples/blob/060d4ffbbe63003f923c8cd7268ee39a495cf21f/3.1/yaml/schema-validation-local.yaml
  input: 'https://raw.githubusercontent.com/readmeio/oas-examples/main/3.1/yaml/schema-validation-local.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
