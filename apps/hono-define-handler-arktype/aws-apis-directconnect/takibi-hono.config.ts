import { defineConfig } from 'takibi-hono/config'

// AWS Direct Connect 2012-10-25, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/directconnect/2012-10-25/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/directconnect/2012-10-25/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
