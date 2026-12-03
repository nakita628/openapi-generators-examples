import { defineConfig } from 'takibi-hono/config'

// OpenFIGI API 1.4.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/openfigi.com/1.4.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/openfigi.com/1.4.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
