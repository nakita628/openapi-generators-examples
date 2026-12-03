import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Identity Toolkit API v2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/identitytoolkit/v2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/identitytoolkit/v2/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
