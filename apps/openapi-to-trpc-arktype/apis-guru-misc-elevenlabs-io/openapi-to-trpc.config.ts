import { defineConfig } from 'openapi-to-trpc'

// ElevenLabs API Documentation 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/elevenlabs.io/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/elevenlabs.io/1.0/openapi.yaml', schema: 'arktype' })
