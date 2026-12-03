import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // HHS Media Services API 2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/hhs.gov/2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/hhs.gov/2/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
