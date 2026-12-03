import { defineConfig } from 'takibi-hono/config'

// ElevenLabs API Documentation 1.0, official OpenAPI spec:
// https://api.elevenlabs.io/openapi.json
export default defineConfig({ input: 'https://api.elevenlabs.io/openapi.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
