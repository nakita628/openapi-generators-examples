import { Elysia } from 'elysia'
import { connections } from './modules/connections'

export const app = new Elysia().use(connections)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
