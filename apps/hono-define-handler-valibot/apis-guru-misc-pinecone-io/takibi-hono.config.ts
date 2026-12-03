import { defineConfig } from 'takibi-hono/config'

// Pinecone API 20230401.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/pinecone.io/20230401.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/pinecone.io/20230401.1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
