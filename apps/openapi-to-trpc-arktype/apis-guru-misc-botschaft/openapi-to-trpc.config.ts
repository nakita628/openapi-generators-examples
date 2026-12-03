import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // FastAPI 0.1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/botschaft.local/0.1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/botschaft.local/0.1.0/openapi.yaml',
  schema: 'arktype',
})
