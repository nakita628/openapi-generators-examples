import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Immich 3.4.0-rc.0, official OpenAPI spec:
  // https://github.com/immich-app/immich/blob/91d4ccc1ab7b832529d7853998e07999575ab4c8/open-api/immich-openapi-specs.json
  input: 'https://raw.githubusercontent.com/immich-app/immich/main/open-api/immich-openapi-specs.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
