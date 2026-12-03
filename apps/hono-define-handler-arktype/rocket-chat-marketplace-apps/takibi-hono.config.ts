import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Marketplace Apps 1.0.0, official OpenAPI spec:
  // https://github.com/RocketChat/Rocket.Chat-Open-API/blob/f28b1e8f782837438914363186730ef4da0b5389/marketplace-apps.yaml
  input: 'https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/marketplace-apps.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
