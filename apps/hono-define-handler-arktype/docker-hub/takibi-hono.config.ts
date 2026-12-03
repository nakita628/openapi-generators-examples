import { defineConfig } from 'takibi-hono/config'

// Docker HUB API 2-beta, official OpenAPI spec:
// https://docs.docker.com/reference/api/hub/latest.yaml
export default defineConfig({ input: 'https://docs.docker.com/reference/api/hub/latest.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
