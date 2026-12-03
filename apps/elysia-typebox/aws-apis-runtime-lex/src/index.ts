import { Elysia } from 'elysia'
import { bot } from './modules/bot'

export const app = new Elysia().use(bot)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
