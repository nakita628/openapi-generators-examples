import { defineConfig } from 'takibi-hono/config'

// PowerTools Developer 2021.1.01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apptigent.com/2021.1.01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apptigent.com/2021.1.01/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
