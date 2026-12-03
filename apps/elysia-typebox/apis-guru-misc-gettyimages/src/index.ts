import { Elysia } from 'elysia'
import { v3 } from './modules/v3'

export const app = new Elysia().use(v3)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
