import { defineConfig } from 'openapi-to-trpc'

// Groundwater Wells, Aquifers and Registry API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/gov.bc.ca/gwells/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/gov.bc.ca/gwells/v1/openapi.yaml', schema: 'arktype' })
