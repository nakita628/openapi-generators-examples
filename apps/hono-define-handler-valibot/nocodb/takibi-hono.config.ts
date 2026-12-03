import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // nocodb 1.0, official OpenAPI spec:
  // https://github.com/nocodb/nocodb/blob/326dd529610f30dc692604172db05ab075f8cbef/packages/nocodb/src/schema/swagger.json
  input: 'https://raw.githubusercontent.com/nocodb/nocodb/develop/packages/nocodb/src/schema/swagger.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
