import { defineConfig } from 'openapi-to-trpc'

// Acko General Insurance Limited 3.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apisetu.gov.in/acko/3.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/acko/3.0.0/openapi.yaml', schema: 'arktype' })
