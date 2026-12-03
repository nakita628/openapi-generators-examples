import { defineConfig } from 'takibi-hono/config'

// Keycloak Admin REST API 1.0, official OpenAPI spec:
// https://www.keycloak.org/docs-api/latest/rest-api/openapi.yaml
export default defineConfig({ input: 'https://www.keycloak.org/docs-api/latest/rest-api/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
