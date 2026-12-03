import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Geomag API 1.3.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amentum.space/global-magnet/1.3.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amentum.space/global-magnet/1.3.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
