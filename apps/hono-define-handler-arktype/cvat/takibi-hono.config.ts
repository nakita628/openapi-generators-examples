import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // CVAT REST API 2.84.1, official OpenAPI spec:
  // https://github.com/cvat-ai/cvat/blob/36dc351bf3217997d778c1a0cce434f2754786ba/cvat/schema.yml
  input: 'https://raw.githubusercontent.com/cvat-ai/cvat/develop/cvat/schema.yml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
