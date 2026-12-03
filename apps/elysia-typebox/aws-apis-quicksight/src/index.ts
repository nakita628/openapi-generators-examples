import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { account } from './modules/account'
import { resources } from './modules/resources'

export const app = new Elysia().use(accounts).use(account).use(resources)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
