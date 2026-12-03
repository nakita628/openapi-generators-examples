import { defineConfig } from 'openapi-to-trpc'

// Gateway 0.5, official OpenAPI spec:
// https://api.apis.guru/v2/specs/ndhm.gov.in/ndhm-gateway/0.5/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/ndhm.gov.in/ndhm-gateway/0.5/openapi.yaml', schema: 'arktype' })
