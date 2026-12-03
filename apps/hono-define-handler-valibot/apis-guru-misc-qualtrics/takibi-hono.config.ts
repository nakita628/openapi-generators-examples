import { defineConfig } from 'takibi-hono/config'

// Qualtrics API 0.2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/qualtrics.com/0.2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/qualtrics.com/0.2/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
