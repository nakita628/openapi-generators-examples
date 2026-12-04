import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // v4 (Hunt Valley), official OpenAPI spec:
  // https://api.apis.guru/v2/specs/drchrono.com/v4 (Hunt Valley)/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/drchrono.com/v4 (Hunt Valley)/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
