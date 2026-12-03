import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Encoding `style` serialization support 1.0.0, official OpenAPI spec:
  // https://github.com/readmeio/oas-examples/blob/060d4ffbbe63003f923c8cd7268ee39a495cf21f/3.0/yaml/schema-encoding-style.yaml
  input: 'https://raw.githubusercontent.com/readmeio/oas-examples/main/3.0/yaml/schema-encoding-style.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
