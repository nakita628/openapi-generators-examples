import { defineConfig } from 'takibi-hono/config'

// Computer Vision Client 2.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/microsoft.com/cognitiveservices-ComputerVision/2.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/microsoft.com/cognitiveservices-ComputerVision/2.1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
