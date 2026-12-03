import { defineConfig } from 'takibi-hono/config'

// Amazon DevOps Guru 2020-12-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/devops-guru/2020-12-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/devops-guru/2020-12-01/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
