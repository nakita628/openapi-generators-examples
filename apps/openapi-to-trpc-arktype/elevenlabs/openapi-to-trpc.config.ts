import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // ElevenLabs API Documentation 1.0, official OpenAPI spec:
  // https://api.elevenlabs.io/openapi.json
  input: 'https://api.elevenlabs.io/openapi.json',
  schema: 'arktype',
})
