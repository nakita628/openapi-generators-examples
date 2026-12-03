import { defineConfig } from 'takibi-hono/config'

// HackathonWatch 0.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/hackathonwatch.com/0.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/hackathonwatch.com/0.1/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
