import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { application } from './modules/application'
import { assetReport } from './modules/assetReport'
import { auth } from './modules/auth'
import { bankTransfer } from './modules/bankTransfer'
import { beta } from './modules/beta'
import { categories } from './modules/categories'
import { credit } from './modules/credit'
import { dashboardUser } from './modules/dashboardUser'
import { depositSwitch } from './modules/depositSwitch'
import { employers } from './modules/employers'
import { employment } from './modules/employment'
import { fdx } from './modules/fdx'
import { identity } from './modules/identity'
import { identityVerification } from './modules/identityVerification'
import { income } from './modules/income'
import { institutions } from './modules/institutions'
import { investments } from './modules/investments'
import { item } from './modules/item'
import { liabilities } from './modules/liabilities'
import { link } from './modules/link'
import { linkDelivery } from './modules/linkDelivery'
import { partner } from './modules/partner'
import { paymentInitiation } from './modules/paymentInitiation'
import { paymentProfile } from './modules/paymentProfile'
import { processor } from './modules/processor'
import { sandbox } from './modules/sandbox'
import { signal } from './modules/signal'
import { transactions } from './modules/transactions'
import { transfer } from './modules/transfer'
import { user } from './modules/user'
import { wallet } from './modules/wallet'
import { watchlistScreening } from './modules/watchlistScreening'
import { webhookVerificationKey } from './modules/webhookVerificationKey'

export const app = new Elysia()
  .use(accounts)
  .use(application)
  .use(assetReport)
  .use(auth)
  .use(bankTransfer)
  .use(beta)
  .use(categories)
  .use(credit)
  .use(dashboardUser)
  .use(depositSwitch)
  .use(employers)
  .use(employment)
  .use(fdx)
  .use(identity)
  .use(identityVerification)
  .use(income)
  .use(institutions)
  .use(investments)
  .use(item)
  .use(liabilities)
  .use(link)
  .use(linkDelivery)
  .use(partner)
  .use(paymentInitiation)
  .use(paymentProfile)
  .use(processor)
  .use(sandbox)
  .use(signal)
  .use(transactions)
  .use(transfer)
  .use(user)
  .use(wallet)
  .use(watchlistScreening)
  .use(webhookVerificationKey)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
