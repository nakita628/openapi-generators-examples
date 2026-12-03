import { defineConfig } from 'openapi-to-trpc'

// Firebase App Distribution API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/firebaseappdistribution/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/firebaseappdistribution/v1/openapi.yaml', schema: 'arktype' })
