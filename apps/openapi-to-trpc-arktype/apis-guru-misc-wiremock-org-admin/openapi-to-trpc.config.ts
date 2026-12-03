import { defineConfig } from 'openapi-to-trpc'

// WireMock 2.35.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/wiremock.org/admin/2.35.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/wiremock.org/admin/2.35.0/openapi.yaml', schema: 'arktype' })
