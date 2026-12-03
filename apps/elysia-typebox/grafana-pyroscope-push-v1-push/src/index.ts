import { Elysia } from 'elysia'
import { pushV1Pusherservice } from './modules/pushV1Pusherservice'

export const app = new Elysia().use(pushV1Pusherservice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
