import { defineConfig } from 'takibi-hono/config'

// Postman API 1.20.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/getpostman.com/1.20.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/getpostman.com/1.20.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
