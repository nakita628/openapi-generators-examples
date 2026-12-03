import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Svix API 1.4, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/svix.com/1.4/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/svix.com/1.4/openapi.yaml',
  schema: 'arktype',
})
