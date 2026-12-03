import { defineConfig } from 'takibi-hono/config'

// Remote Settings PROD 1.22, official OpenAPI spec:
// https://api.apis.guru/v2/specs/mozilla.com/kinto/1.22/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/mozilla.com/kinto/1.22/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
