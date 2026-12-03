import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // OpenAPI definition v0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/peoplegeneratorapi.live/v0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/peoplegeneratorapi.live/v0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
