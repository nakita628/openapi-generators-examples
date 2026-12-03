import { Elysia } from 'elysia'
import { status } from './modules/status'

export const app = new Elysia().use(status)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
