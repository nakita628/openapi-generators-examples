import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // eNanoMapper database 4.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/ideaconsult.net/enanomapper/4.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/ideaconsult.net/enanomapper/4.0.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
