import { defineConfig } from 'openapi-to-trpc'

// Historische Daten 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/rapidapi.com/ecowetter/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/rapidapi.com/ecowetter/1.0.0/openapi.yaml', schema: 'arktype' })
