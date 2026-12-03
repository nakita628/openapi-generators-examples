import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Interzoid Get Weather By Zip Code API 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/interzoid.com/getweatherzip/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/interzoid.com/getweatherzip/1.0.0/openapi.yaml',
  schema: 'effect', defineHandler: { output: 'src/routes.ts', template: true },
})
