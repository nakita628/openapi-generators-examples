import { defineConfig } from 'takibi-hono/config'

// Cloud Asset API v1p7beta1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/cloudasset/v1p7beta1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/cloudasset/v1p7beta1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
