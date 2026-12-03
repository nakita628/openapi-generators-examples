import { defineConfig } from 'openapi-to-trpc'

// Cloud Healthcare API v1beta1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/healthcare/v1beta1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/healthcare/v1beta1/openapi.yaml', schema: 'arktype' })
