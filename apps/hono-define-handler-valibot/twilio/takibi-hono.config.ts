import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Twilio - Api 1.0.0, official OpenAPI spec:
  // https://github.com/twilio/twilio-oai/blob/090e1654f5ca1f6a01b6a117fbec5f75c44f44d7/spec/json/twilio_api_v2010.json
  input: 'https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_api_v2010.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
