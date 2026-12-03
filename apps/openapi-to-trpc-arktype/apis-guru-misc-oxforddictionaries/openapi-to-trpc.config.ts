import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Oxford Dictionaries 1.11.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/oxforddictionaries.com/1.11.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/oxforddictionaries.com/1.11.0/openapi.yaml',
  schema: 'arktype',
})
