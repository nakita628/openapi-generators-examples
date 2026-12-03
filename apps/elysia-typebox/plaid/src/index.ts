import { Elysia } from 'elysia'
import { assetReport } from './modules/assetReport'
import { cra } from './modules/cra'
import { credit } from './modules/credit'
import { consumerReport } from './modules/consumerReport'
import { oauth } from './modules/oauth'
import { statements } from './modules/statements'
import { consent } from './modules/consent'
import { item } from './modules/item'
import { application } from './modules/application'
import { userAccount } from './modules/userAccount'
import { profile } from './modules/profile'
import { network } from './modules/network'
import { auth } from './modules/auth'
import { transactions } from './modules/transactions'
import { sandbox } from './modules/sandbox'
import { cashflowReport } from './modules/cashflowReport'
import { user } from './modules/user'
import { institutions } from './modules/institutions'
import { accounts } from './modules/accounts'
import { categories } from './modules/categories'
import { identity } from './modules/identity'
import { dashboardUser } from './modules/dashboardUser'
import { identityVerification } from './modules/identityVerification'
import { watchlistScreening } from './modules/watchlistScreening'
import { beacon } from './modules/beacon'
import { protect } from './modules/protect'
import { businessVerification } from './modules/businessVerification'
import { processor } from './modules/processor'
import { beta } from './modules/beta'
import { webhookVerificationKey } from './modules/webhookVerificationKey'
import { liabilities } from './modules/liabilities'
import { paymentInitiation } from './modules/paymentInitiation'
import { investments } from './modules/investments'
import { link } from './modules/link'
import { session } from './modules/session'
import { transfer } from './modules/transfer'
import { bankTransfer } from './modules/bankTransfer'
import { employers } from './modules/employers'
import { income } from './modules/income'
import { employment } from './modules/employment'
import { signal } from './modules/signal'
import { wallet } from './modules/wallet'
import { issues } from './modules/issues'
import { paymentProfile } from './modules/paymentProfile'
import { partner } from './modules/partner'
import { fdx } from './modules/fdx'

export const app = new Elysia()
  .use(assetReport)
  .use(cra)
  .use(credit)
  .use(consumerReport)
  .use(oauth)
  .use(statements)
  .use(consent)
  .use(item)
  .use(application)
  .use(userAccount)
  .use(profile)
  .use(network)
  .use(auth)
  .use(transactions)
  .use(sandbox)
  .use(cashflowReport)
  .use(user)
  .use(institutions)
  .use(accounts)
  .use(categories)
  .use(identity)
  .use(dashboardUser)
  .use(identityVerification)
  .use(watchlistScreening)
  .use(beacon)
  .use(protect)
  .use(businessVerification)
  .use(processor)
  .use(beta)
  .use(webhookVerificationKey)
  .use(liabilities)
  .use(paymentInitiation)
  .use(investments)
  .use(link)
  .use(session)
  .use(transfer)
  .use(bankTransfer)
  .use(employers)
  .use(income)
  .use(employment)
  .use(signal)
  .use(wallet)
  .use(issues)
  .use(paymentProfile)
  .use(partner)
  .use(fdx)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
