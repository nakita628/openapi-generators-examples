import { defineConfig } from 'takibi-hono/config'

// Keycloak Admin REST API 1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/keycloak.local/1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/keycloak.local/1/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
