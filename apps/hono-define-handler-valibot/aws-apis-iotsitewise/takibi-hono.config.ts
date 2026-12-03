import { defineConfig } from 'takibi-hono/config'

// AWS IoT SiteWise 2019-12-02, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/iotsitewise/2019-12-02/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotsitewise/2019-12-02/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
