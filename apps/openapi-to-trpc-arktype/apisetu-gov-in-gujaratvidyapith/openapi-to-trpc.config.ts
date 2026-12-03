import { defineConfig } from 'openapi-to-trpc'

// Gujarat Vidyapith, Ahmedabad 3.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apisetu.gov.in/gujaratvidyapith/3.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/gujaratvidyapith/3.0.0/openapi.yaml', schema: 'arktype' })
