import { defineConfig } from 'openapi-to-trpc'

// News Plugin v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/freetv-app.com/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/freetv-app.com/v1/openapi.yaml', schema: 'arktype' })
