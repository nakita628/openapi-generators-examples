import { defineConfig } from 'openapi-to-trpc'

// obono RKSV API 1.4.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/obono.at/1.4.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/obono.at/1.4.0.0/openapi.yaml', schema: 'arktype' })
