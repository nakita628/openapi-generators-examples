import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Blockfrost.io ~ API Documentation 0.1.93, official OpenAPI spec:
  // https://github.com/blockfrost/openapi/blob/1d4d5d8bac8f0c641eea5c6f7b1f3fbbed8d1505/blockfrost-openapi.yaml
  input: 'https://raw.githubusercontent.com/blockfrost/openapi/master/blockfrost-openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
