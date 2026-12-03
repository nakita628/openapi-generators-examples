import { Elysia } from 'elysia'
import { accountingCategories } from './modules/accountingCategories'
import { accountNameValidation } from './modules/accountNameValidation'
import { accounts } from './modules/accounts'
import { analytics } from './modules/analytics'
import { cardInvitations } from './modules/cardInvitations'
import { cards } from './modules/cards'
import { counterparties } from './modules/counterparties'
import { counterparty } from './modules/counterparty'
import { rate } from './modules/rate'
import { exchange } from './modules/exchange'
import { exchangeReasons } from './modules/exchangeReasons'
import { expenses } from './modules/expenses'
import { labelGroups } from './modules/labelGroups'
import { paymentDrafts } from './modules/paymentDrafts'
import { payoutLinks } from './modules/payoutLinks'
import { sandbox } from './modules/sandbox'
import { taxRates } from './modules/taxRates'
import { teamMembers } from './modules/teamMembers'
import { roles } from './modules/roles'
import { departments } from './modules/departments'
import { transactions } from './modules/transactions'
import { transaction } from './modules/transaction'
import { pay } from './modules/pay'
import { transfer } from './modules/transfer'
import { transferReasons } from './modules/transferReasons'
import { webhook } from './modules/webhook'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(accountingCategories)
  .use(accountNameValidation)
  .use(accounts)
  .use(analytics)
  .use(cardInvitations)
  .use(cards)
  .use(counterparties)
  .use(counterparty)
  .use(rate)
  .use(exchange)
  .use(exchangeReasons)
  .use(expenses)
  .use(labelGroups)
  .use(paymentDrafts)
  .use(payoutLinks)
  .use(sandbox)
  .use(taxRates)
  .use(teamMembers)
  .use(roles)
  .use(departments)
  .use(transactions)
  .use(transaction)
  .use(pay)
  .use(transfer)
  .use(transferReasons)
  .use(webhook)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
