import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // ElevenLabs API Documentation 1.0, official OpenAPI spec:
  // https://api.elevenlabs.io/openapi.json
  input: 'https://api.elevenlabs.io/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
