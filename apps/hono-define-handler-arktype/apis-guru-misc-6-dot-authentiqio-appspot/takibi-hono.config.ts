import { defineConfig } from 'takibi-hono/config'

// Authentiq API 6, official OpenAPI spec:
// https://api.apis.guru/v2/specs/6-dot-authentiqio.appspot.com/6/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/6-dot-authentiqio.appspot.com/6/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
