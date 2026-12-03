import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Pinecone Control Plane API 2025-04, official OpenAPI spec:
  // https://github.com/pinecone-io/pinecone-api/blob/7855e85a905eacf2f1069a0f1b5e578c69d85d26/2025-04/db_control_2025-04.oas.yaml
  input: 'https://raw.githubusercontent.com/pinecone-io/pinecone-api/main/2025-04/db_control_2025-04.oas.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
