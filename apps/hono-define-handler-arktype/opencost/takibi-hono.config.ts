import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // OpenCost API 1.0.0, official OpenAPI spec:
  // https://github.com/opencost/opencost/blob/daa5e9af821051b143cb4e7fe588df82be6877fe/docs/swagger.json
  input: 'https://raw.githubusercontent.com/opencost/opencost/develop/docs/swagger.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
