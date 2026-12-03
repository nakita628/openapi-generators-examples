import { Elysia } from 'elysia'
import { queues } from './modules/queues'
import { status } from './modules/status'

export const app = new Elysia().use(queues).use(status)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
