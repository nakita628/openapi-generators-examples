import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // FileRise API 3.3.2, official OpenAPI spec:
  // https://github.com/error311/FileRise/blob/824af0f472534e49b23b085144773a5ee5fa67d4/openapi.json.dist
  input: 'https://raw.githubusercontent.com/error311/FileRise/master/openapi.json.dist',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
