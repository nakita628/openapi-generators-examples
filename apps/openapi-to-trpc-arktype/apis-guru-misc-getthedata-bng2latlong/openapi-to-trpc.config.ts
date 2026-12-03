import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // bng2latlong 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/getthedata.com/bng2latlong/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/getthedata.com/bng2latlong/1.0/openapi.yaml',
  schema: 'arktype',
})
