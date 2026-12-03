import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Keycloak Admin REST API 1.0, official OpenAPI spec:
  // https://www.keycloak.org/docs-api/latest/rest-api/openapi.yaml
  input: 'https://www.keycloak.org/docs-api/latest/rest-api/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
