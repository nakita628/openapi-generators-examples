import { defineConfig } from 'takibi-hono/config'

// Cloud TPU API v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/tpu/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/tpu/v2/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
