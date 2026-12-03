import { Elysia } from 'elysia'
import { uuid } from './modules/uuid'

export const app = new Elysia().use(uuid)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
