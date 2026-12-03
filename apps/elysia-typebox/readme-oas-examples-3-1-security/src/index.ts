import { Elysia } from 'elysia'
import { anything } from './modules/anything'
import { status } from './modules/status'

export const app = new Elysia().use(anything).use(status)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
