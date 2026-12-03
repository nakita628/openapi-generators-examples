import { Elysia } from 'elysia'
import { configuration } from './modules/configuration'
import { intent } from './modules/intent'
import { queues } from './modules/queues'

export const app = new Elysia().use(configuration).use(intent).use(queues)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
