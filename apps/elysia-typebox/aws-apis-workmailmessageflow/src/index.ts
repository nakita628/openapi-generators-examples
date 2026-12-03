import { Elysia } from 'elysia'
import { messages } from './modules/messages'

export const app = new Elysia().use(messages)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
