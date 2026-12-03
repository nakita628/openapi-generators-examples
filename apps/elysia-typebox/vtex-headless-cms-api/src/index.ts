import { Elysia } from 'elysia'
import { v } from './modules/v'

export const app = new Elysia().use(v)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
