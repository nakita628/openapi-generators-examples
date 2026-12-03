import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Lidarr 1.0.0, official OpenAPI spec:
  // https://github.com/Lidarr/Lidarr/blob/fddd87f9a2eef3d5abfc6173d62cae15e41926ba/src/Lidarr.Api.V1/openapi.json
  input: 'https://raw.githubusercontent.com/Lidarr/Lidarr/develop/src/Lidarr.Api.V1/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
