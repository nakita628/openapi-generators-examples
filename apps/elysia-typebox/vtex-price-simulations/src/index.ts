import { Elysia } from 'elysia'
import { v } from './modules/v'
import { sessions } from './modules/sessions'

export const app = new Elysia().use(v).use(sessions)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
