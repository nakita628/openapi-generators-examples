import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AivisSpeech Engine latest, official OpenAPI spec:
  // https://github.com/Aivis-Project/AivisSpeech/blob/77a3675f7b76865cfa0253ac30f41ef1dd822e27/openapi.json
  input: 'https://raw.githubusercontent.com/Aivis-Project/AivisSpeech/master/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
