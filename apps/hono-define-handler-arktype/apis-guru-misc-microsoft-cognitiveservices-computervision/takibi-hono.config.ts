import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Computer Vision Client 2.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/microsoft.com/cognitiveservices-ComputerVision/2.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/microsoft.com/cognitiveservices-ComputerVision/2.1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
