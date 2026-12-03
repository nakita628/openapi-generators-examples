import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // TechPort 3.4.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/nasa.gov/asteroids neows/3.4.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/nasa.gov/asteroids neows/3.4.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
