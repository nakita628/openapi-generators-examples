import { Elysia } from 'elysia'
import { account } from './modules/account'
import { number } from './modules/number'

export const app = new Elysia().use(account).use(number)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
