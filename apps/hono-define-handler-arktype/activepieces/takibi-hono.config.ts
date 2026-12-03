import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Activepieces Documentation 0.0.0, official OpenAPI spec:
  // https://github.com/activepieces/activepieces/blob/255b9cda6eda9ab1cc30936c1328f43978eecebd/docs/openapi.json
  input: 'https://raw.githubusercontent.com/activepieces/activepieces/main/docs/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
