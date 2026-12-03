import { defineConfig } from 'takibi-hono/config'

// The SureVoIP RESTful API 9dcb0dc8, official OpenAPI spec:
// https://api.apis.guru/v2/specs/surevoip.co.uk/9dcb0dc8/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/surevoip.co.uk/9dcb0dc8/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
