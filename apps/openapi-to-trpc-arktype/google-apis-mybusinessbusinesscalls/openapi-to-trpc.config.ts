import { defineConfig } from 'openapi-to-trpc'

// My Business Business Calls API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/mybusinessbusinesscalls/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/mybusinessbusinesscalls/v1/openapi.yaml', schema: 'arktype' })
