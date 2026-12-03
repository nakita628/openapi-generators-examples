import { defineConfig } from 'takibi-hono/config'

// Amazon Machine Learning 2014-12-12, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/machinelearning/2014-12-12/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/machinelearning/2014-12-12/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
