import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Content Management 1.0.0, official OpenAPI spec:
  // https://github.com/RocketChat/Rocket.Chat-Open-API/blob/f28b1e8f782837438914363186730ef4da0b5389/content-management.yaml
  input: 'https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/content-management.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
