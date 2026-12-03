import { defineConfig } from 'takibi-hono/config'

// AmplifyBackend 2020-08-11, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/amplifybackend/2020-08-11/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/amplifybackend/2020-08-11/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
