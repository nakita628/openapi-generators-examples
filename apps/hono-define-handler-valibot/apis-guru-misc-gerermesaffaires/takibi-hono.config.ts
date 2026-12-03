import { defineConfig } from 'takibi-hono/config'

// GererMesAffaires {REST:API} 1.0.6, official OpenAPI spec:
// https://api.apis.guru/v2/specs/gerermesaffaires.com/1.0.6/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/gerermesaffaires.com/1.0.6/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
