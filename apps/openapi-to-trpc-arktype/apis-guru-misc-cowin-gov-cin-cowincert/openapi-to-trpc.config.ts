import { defineConfig } from 'openapi-to-trpc'

// Co-WIN Certificate API 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/cowin.gov.cin/cowincert/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/cowin.gov.cin/cowincert/1.0.0/openapi.yaml', schema: 'arktype' })
