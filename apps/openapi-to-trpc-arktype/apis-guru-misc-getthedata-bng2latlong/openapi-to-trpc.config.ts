import { defineConfig } from 'openapi-to-trpc'

// bng2latlong 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/getthedata.com/bng2latlong/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/getthedata.com/bng2latlong/1.0/openapi.yaml', schema: 'arktype' })
