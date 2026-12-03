import { defineConfig } from 'takibi-hono/config'

// Upstash Workflow REST API 2.0.0, official OpenAPI spec:
// https://github.com/upstash/docs/blob/538aa291fffd4e0bd934be4b784a0e76714eb135/workflow/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/upstash/docs/main/workflow/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
