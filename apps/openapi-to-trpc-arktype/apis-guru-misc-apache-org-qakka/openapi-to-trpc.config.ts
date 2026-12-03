import { defineConfig } from 'openapi-to-trpc'

// Qakka v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apache.org/qakka/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apache.org/qakka/v1/openapi.yaml', schema: 'arktype' })
