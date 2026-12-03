import { Elysia } from 'elysia'
import { account } from './modules/account'
import { accounts } from './modules/accounts'

export const app = new Elysia().use(account).use(accounts)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
