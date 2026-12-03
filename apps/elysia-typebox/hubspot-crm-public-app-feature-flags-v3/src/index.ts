import { Elysia } from 'elysia'
import { featureFlags } from './modules/featureFlags'

export const app = new Elysia().use(featureFlags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
