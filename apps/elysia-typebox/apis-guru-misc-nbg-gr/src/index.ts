import { Elysia } from 'elysia'
import { accountAccessConsents } from './modules/accountAccessConsents'
import { accounts } from './modules/accounts'
import { party } from './modules/party'
import { sandbox } from './modules/sandbox'

export const app = new Elysia().use(accountAccessConsents).use(accounts).use(party).use(sandbox)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
