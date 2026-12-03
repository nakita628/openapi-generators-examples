import { defineConfig } from 'takibi-hono/config'

// APIs.guru 2.2.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apis.guru/2.2.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apis.guru/2.2.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
