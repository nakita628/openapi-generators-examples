import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Support for parameter serialization 1.0.0, official OpenAPI spec:
  // https://github.com/readmeio/oas-examples/blob/060d4ffbbe63003f923c8cd7268ee39a495cf21f/3.1/yaml/parameters-style.yaml
  input: 'https://raw.githubusercontent.com/readmeio/oas-examples/main/3.1/yaml/parameters-style.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
