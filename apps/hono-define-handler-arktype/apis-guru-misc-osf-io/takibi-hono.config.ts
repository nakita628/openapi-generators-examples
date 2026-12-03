import { defineConfig } from 'takibi-hono/config'

// OSF APIv2 Documentation 2.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/osf.io/2.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/osf.io/2.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
