import { defineConfig } from 'takibi-hono/config'

// Support for `additionalProperties` declarations 1.0.0, official OpenAPI spec:
// https://github.com/readmeio/oas-examples/blob/060d4ffbbe63003f923c8cd7268ee39a495cf21f/3.0/yaml/schema-additional-properties.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/readmeio/oas-examples/main/3.0/yaml/schema-additional-properties.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
