import { defineConfig } from 'openapi-to-trpc'

// GraphHopper Directions API 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/graphhopper.com/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/graphhopper.com/1.0.0/openapi.yaml', schema: 'arktype' })
