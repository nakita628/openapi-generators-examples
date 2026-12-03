import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Appwrite 1.7.4, official OpenAPI spec:
  // https://github.com/appwrite/appwrite/blob/a94d33649b86996837adb5a4c7fbcad32d659754/app/config/specs/open-api3-latest-server.json
  input: 'https://raw.githubusercontent.com/appwrite/appwrite/1.7.x/app/config/specs/open-api3-latest-server.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
