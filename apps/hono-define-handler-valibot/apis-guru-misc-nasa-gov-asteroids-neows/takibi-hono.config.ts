import { defineConfig } from 'takibi-hono/config'

// TechPort 3.4.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/nasa.gov/asteroids neows/3.4.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/nasa.gov/asteroids neows/3.4.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
