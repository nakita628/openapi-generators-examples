import { defineConfig } from 'takibi-hono/config'

// AWS Cloud Map 2017-03-14, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/servicediscovery/2017-03-14/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/servicediscovery/2017-03-14/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
