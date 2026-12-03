import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // OPTIMADE API 1.1.0~develop, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/optimade.local/1.1.0~develop/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/optimade.local/1.1.0~develop/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
