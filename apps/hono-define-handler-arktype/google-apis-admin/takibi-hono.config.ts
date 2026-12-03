import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Admin SDK API directory_v1, official OpenAPI spec:
  // https://github.com/APIs-guru/openapi-directory/blob/f04b8d0bcd39c52e1cf3ad7a5fe744709832ae49/APIs/googleapis.com/admin/directory_v1/openapi.yaml
  input: 'https://raw.githubusercontent.com/APIs-guru/openapi-directory/main/APIs/googleapis.com/admin/directory_v1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
