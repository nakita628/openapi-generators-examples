import { defineConfig } from 'takibi-hono/config'

// VTEX Headless CMS 0.31.2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/vtex.local/Headless-CMS-API/0.31.2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/vtex.local/Headless-CMS-API/0.31.2/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
