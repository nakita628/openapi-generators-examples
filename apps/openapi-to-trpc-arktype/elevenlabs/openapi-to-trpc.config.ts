import { defineConfig } from 'openapi-to-trpc'

// ElevenLabs API Documentation 1.0, official OpenAPI spec:
// https://api.elevenlabs.io/openapi.json
export default defineConfig({ input: 'https://api.elevenlabs.io/openapi.json', schema: 'arktype' })
