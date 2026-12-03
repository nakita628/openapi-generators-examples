import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Cloud Life Sciences API v2beta, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/lifesciences/v2beta/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/lifesciences/v2beta/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
