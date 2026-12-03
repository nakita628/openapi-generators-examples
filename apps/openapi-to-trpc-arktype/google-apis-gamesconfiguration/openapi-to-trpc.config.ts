import { defineConfig } from 'openapi-to-trpc'

// Google Play Game Services Publishing API v1configuration, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/gamesConfiguration/v1configuration/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/gamesConfiguration/v1configuration/openapi.yaml', schema: 'arktype' })
