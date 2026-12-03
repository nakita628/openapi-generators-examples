import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { marketdata } from './modules/marketdata'
import { oauth } from './modules/oauth'
import { secdef } from './modules/secdef'

export const app = new Elysia().use(accounts).use(marketdata).use(oauth).use(secdef)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
