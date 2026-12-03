import { Elysia } from 'elysia'
import { subscribe } from './modules/subscribe'

export const app = new Elysia().use(subscribe)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
