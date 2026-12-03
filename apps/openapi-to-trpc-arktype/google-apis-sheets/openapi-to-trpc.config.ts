import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Google Sheets API v4, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/sheets/v4/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/sheets/v4/openapi.yaml',
  schema: 'arktype',
})
