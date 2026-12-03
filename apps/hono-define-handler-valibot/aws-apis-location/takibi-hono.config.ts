import { defineConfig } from 'takibi-hono/config'

// Amazon Location Service 2020-11-19, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/location/2020-11-19/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/location/2020-11-19/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
