import { defineConfig } from 'openapi-to-trpc'

// Clubhouse API 1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/clubhouseapi.com/1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/clubhouseapi.com/1/openapi.yaml', schema: 'arktype' })
