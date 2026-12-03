import { Elysia } from 'elysia'
import { v05 } from './modules/v05'

export const app = new Elysia().use(v05)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
