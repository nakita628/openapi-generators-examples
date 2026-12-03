import { defineConfig } from 'openapi-to-trpc'

// Amazon Cognito Sync 2014-06-30, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/cognito-sync/2014-06-30/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/cognito-sync/2014-06-30/openapi.yaml', schema: 'arktype' })
