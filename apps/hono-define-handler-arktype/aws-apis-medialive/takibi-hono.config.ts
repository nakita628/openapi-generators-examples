import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Elemental MediaLive 2017-10-14, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/medialive/2017-10-14/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/medialive/2017-10-14/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
