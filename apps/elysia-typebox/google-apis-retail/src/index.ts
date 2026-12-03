import { Elysia } from 'elysia'
import { v2alpha } from './modules/v2alpha'

export const app = new Elysia().use(v2alpha)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
