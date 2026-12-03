import { Elysia } from 'elysia'
import { key } from './modules/key'
import { login } from './modules/login'
import { scope } from './modules/scope'

export const app = new Elysia().use(key).use(login).use(scope)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
