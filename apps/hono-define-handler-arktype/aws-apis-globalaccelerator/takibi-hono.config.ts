import { defineConfig } from 'takibi-hono/config'

// AWS Global Accelerator 2018-08-08, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/globalaccelerator/2018-08-08/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/globalaccelerator/2018-08-08/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
