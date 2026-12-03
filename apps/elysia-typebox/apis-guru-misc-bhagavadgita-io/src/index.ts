import { Elysia } from 'elysia'
import { api } from './modules/api'
import { auth } from './modules/auth'

export const app = new Elysia().use(api).use(auth)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
