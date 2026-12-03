import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Self Service Developer API 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/peoplefinderspro.com/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/peoplefinderspro.com/1.0.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
