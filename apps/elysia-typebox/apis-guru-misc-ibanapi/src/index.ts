import { Elysia } from 'elysia'
import { balance } from './modules/balance'
import { validate } from './modules/validate'
import { validateBasic } from './modules/validateBasic'

export const app = new Elysia().use(balance).use(validate).use(validateBasic)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
