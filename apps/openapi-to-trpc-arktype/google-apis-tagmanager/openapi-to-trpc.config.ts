import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Tag Manager API v2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/tagmanager/v2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/tagmanager/v2/openapi.yaml',
  schema: 'arktype',
})
