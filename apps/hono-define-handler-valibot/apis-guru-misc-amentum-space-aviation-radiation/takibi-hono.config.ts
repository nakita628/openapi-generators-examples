import { defineConfig } from 'takibi-hono/config'

// Aviation Radiation API 1.5.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amentum.space/aviation_radiation/1.5.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amentum.space/aviation_radiation/1.5.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
