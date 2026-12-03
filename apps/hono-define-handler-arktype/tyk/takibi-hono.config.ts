import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Tyk Gateway API 5.16.0, official OpenAPI spec:
  // https://github.com/TykTechnologies/tyk/blob/511797f3400d17a021a2e107a8a43e56704abf8e/swagger.yml
  input: 'https://raw.githubusercontent.com/TykTechnologies/tyk/master/swagger.yml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
