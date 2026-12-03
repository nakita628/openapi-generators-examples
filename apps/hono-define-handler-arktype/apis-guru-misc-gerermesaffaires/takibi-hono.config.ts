import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // GererMesAffaires {REST:API} 1.0.6, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/gerermesaffaires.com/1.0.6/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/gerermesaffaires.com/1.0.6/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
