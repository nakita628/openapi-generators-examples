import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // REST API 1.0.0, official OpenAPI spec:
  // https://github.com/deepgram/deepgram-api-specs/blob/1255c7a0250104e89a6de9c9d1109213858c1c77/openapi.yml
  input: 'https://raw.githubusercontent.com/deepgram/deepgram-api-specs/main/openapi.yml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
