import { defineConfig } from 'takibi-hono/config'

// Custom Vision Training Client 3.2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/microsoft.com/cognitiveservices-Training/3.2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/microsoft.com/cognitiveservices-Training/3.2/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
