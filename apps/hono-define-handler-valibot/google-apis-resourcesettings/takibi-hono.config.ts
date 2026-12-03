import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Resource Settings API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/resourcesettings/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/resourcesettings/v1/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
