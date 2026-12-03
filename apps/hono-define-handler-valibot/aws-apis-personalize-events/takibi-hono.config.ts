import { defineConfig } from 'takibi-hono/config'

// Amazon Personalize Events 2018-03-22, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/personalize-events/2018-03-22/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/personalize-events/2018-03-22/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
