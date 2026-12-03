import { defineConfig } from 'takibi-hono/config'

// trash nothing 1.3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/trashnothing.com/1.3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/trashnothing.com/1.3/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
