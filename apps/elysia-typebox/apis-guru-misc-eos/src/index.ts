import { Elysia } from 'elysia'
import { net } from './modules/net'

export const app = new Elysia().use(net)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
