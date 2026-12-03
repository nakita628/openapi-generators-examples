import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Lithic Developer API 1.0.0, official OpenAPI spec:
  // https://github.com/lithic-com/lithic-openapi/blob/c2243912e9b99f2fb94c194ca4fb426d40b4f582/lithic-openapi.yml
  input: 'https://raw.githubusercontent.com/lithic-com/lithic-openapi/main/lithic-openapi.yml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
