import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // E2B API 0.1.0, official OpenAPI spec:
  // https://github.com/e2b-dev/E2B/blob/409068c865cdbc38c968088f6a274d1421b712c2/spec/openapi.yml
  input: 'https://raw.githubusercontent.com/e2b-dev/E2B/main/spec/openapi.yml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
