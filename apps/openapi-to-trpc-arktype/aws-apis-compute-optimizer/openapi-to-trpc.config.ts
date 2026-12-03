import { defineConfig } from 'openapi-to-trpc'

// AWS Compute Optimizer 2019-11-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/compute-optimizer/2019-11-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/compute-optimizer/2019-11-01/openapi.yaml', schema: 'arktype' })
