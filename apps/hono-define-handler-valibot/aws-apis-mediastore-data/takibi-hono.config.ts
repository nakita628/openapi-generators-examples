import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Elemental MediaStore Data Plane 2017-09-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/mediastore-data/2017-09-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/mediastore-data/2017-09-01/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
