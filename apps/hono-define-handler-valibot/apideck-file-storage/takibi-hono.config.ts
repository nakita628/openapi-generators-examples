import { defineConfig } from 'takibi-hono/config'

// File storage API 9.3.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apideck.com/file-storage/9.3.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apideck.com/file-storage/9.3.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
