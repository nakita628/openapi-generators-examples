import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Pinecone API 20230401.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/pinecone.io/20230401.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/pinecone.io/20230401.1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
