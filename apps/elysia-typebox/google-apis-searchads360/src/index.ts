import { Elysia } from 'elysia'
import { v0 } from './modules/v0'

export const app = new Elysia().use(v0)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
