import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Outline API 0.1.0, official OpenAPI spec:
  // https://github.com/outline/openapi/blob/ca203eeef604f499bf3f91df61d04c156eac884c/spec3.yml
  input: 'https://raw.githubusercontent.com/outline/openapi/main/spec3.yml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
