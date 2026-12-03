import { defineConfig } from 'takibi-hono/config'

// Twilio - Api 1.0.0, official OpenAPI spec:
// https://github.com/twilio/twilio-oai/blob/090e1654f5ca1f6a01b6a117fbec5f75c44f44d7/spec/json/twilio_api_v2010.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_api_v2010.json', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
