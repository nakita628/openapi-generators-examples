import { Elysia } from 'elysia'
import { auth } from './modules/auth'
import { store } from './modules/store'

export const app = new Elysia().use(auth).use(store)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
