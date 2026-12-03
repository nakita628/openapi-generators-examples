import { defineConfig } from 'takibi-hono/config'

// Space Radiation API 1.1.2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amentum.space/space_radiation/1.1.2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amentum.space/space_radiation/1.1.2/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
