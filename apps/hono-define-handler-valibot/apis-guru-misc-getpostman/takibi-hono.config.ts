import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Postman API 1.20.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/getpostman.com/1.20.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/getpostman.com/1.20.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
