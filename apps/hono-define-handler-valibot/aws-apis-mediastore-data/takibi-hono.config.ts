import { defineConfig } from 'takibi-hono/config'

// AWS Elemental MediaStore Data Plane 2017-09-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/mediastore-data/2017-09-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/mediastore-data/2017-09-01/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
