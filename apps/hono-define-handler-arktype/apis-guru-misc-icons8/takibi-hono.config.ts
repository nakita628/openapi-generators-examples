import { defineConfig } from 'takibi-hono/config'

// Use a [New Version](https://icons8.github.io/icons8-docs/) Instead 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/icons8.com/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/icons8.com/1.0.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
