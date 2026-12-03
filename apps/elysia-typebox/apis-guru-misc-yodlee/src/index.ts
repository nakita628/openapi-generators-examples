import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { auth } from './modules/auth'
import { cobrand } from './modules/cobrand'
import { configs } from './modules/configs'
import { dataextracts } from './modules/dataextracts'
import { derived } from './modules/derived'
import { documents } from './modules/documents'
import { holdings } from './modules/holdings'
import { provideraccounts } from './modules/provideraccounts'
import { providers } from './modules/providers'
import { statements } from './modules/statements'
import { transactions } from './modules/transactions'
import { user } from './modules/user'
import { verification } from './modules/verification'
import { verifyaccount } from './modules/verifyaccount'

export const app = new Elysia()
  .use(accounts)
  .use(auth)
  .use(cobrand)
  .use(configs)
  .use(dataextracts)
  .use(derived)
  .use(documents)
  .use(holdings)
  .use(provideraccounts)
  .use(providers)
  .use(statements)
  .use(transactions)
  .use(user)
  .use(verification)
  .use(verifyaccount)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
