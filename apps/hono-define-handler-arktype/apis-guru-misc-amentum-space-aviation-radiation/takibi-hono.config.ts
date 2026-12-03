import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Aviation Radiation API 1.5.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amentum.space/aviation_radiation/1.5.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amentum.space/aviation_radiation/1.5.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
