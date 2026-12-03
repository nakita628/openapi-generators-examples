import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // PDF Blocks API 1.5.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/pdfblocks.com/1.5.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/pdfblocks.com/1.5.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
