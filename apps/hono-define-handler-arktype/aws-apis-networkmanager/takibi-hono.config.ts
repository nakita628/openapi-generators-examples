import { defineConfig } from 'takibi-hono/config'

// AWS Network Manager 2019-07-05, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/networkmanager/2019-07-05/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/networkmanager/2019-07-05/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
