import { Elysia } from 'elysia'
import { bots } from './modules/bots'

export const app = new Elysia().use(bots)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
