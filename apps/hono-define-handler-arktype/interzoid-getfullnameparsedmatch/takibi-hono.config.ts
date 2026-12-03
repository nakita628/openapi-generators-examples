import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Interzoid Get Full Name Parsed Match Similarity Key API 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/interzoid.com/getfullnameparsedmatch/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/interzoid.com/getfullnameparsedmatch/1.0.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
