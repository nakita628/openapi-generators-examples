import { defineConfig } from 'openapi-to-trpc'

// IAM Service Account Credentials API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/iamcredentials/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/iamcredentials/v1/openapi.yaml', schema: 'arktype' })
