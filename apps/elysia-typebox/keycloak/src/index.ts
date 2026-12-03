import { Elysia } from 'elysia'
import { admin } from './modules/admin'

export const app = new Elysia().use(admin)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
