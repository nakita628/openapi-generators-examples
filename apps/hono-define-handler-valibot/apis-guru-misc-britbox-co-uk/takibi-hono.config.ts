import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Rocket Services 3.730.300-ref-1-39-0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/britbox.co.uk/3.730.300-ref-1-39-0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/britbox.co.uk/3.730.300-ref-1-39-0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
