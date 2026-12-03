import { defineConfig } from 'takibi-hono/config'

// nocodb 1.0, official OpenAPI spec:
// https://github.com/nocodb/nocodb/blob/326dd529610f30dc692604172db05ab075f8cbef/packages/nocodb/src/schema/swagger.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/nocodb/nocodb/develop/packages/nocodb/src/schema/swagger.json', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
