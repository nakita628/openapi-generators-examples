import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // bng2latlong 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/getthedata.com/bng2latlong/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/getthedata.com/bng2latlong/1.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
