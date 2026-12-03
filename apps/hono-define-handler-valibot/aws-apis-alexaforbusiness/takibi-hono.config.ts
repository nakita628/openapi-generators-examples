import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Alexa For Business 2017-11-09, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/alexaforbusiness/2017-11-09/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/alexaforbusiness/2017-11-09/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
