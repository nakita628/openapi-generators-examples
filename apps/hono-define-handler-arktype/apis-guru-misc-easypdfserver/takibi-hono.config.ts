import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // EasyPDFServer 1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/easypdfserver.com/1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/easypdfserver.com/1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
