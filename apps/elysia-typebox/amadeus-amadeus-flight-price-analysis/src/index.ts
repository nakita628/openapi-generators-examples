import { Elysia } from 'elysia'
import { analytics } from './modules/analytics'

export const app = new Elysia().use(analytics)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
