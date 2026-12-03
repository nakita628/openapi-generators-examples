import { defineConfig } from 'openapi-to-trpc'

// Contact Center AI Insights API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/contactcenterinsights/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/contactcenterinsights/v1/openapi.yaml', schema: 'arktype' })
