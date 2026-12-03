import { defineConfig } from 'takibi-hono/config'

// Amazon Neptune 2014-10-31, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/neptune/2014-10-31/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/neptune/2014-10-31/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
