import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { batchpayments } from './modules/batchpayments'
import { banktransactions } from './modules/banktransactions'
import { banktransfers } from './modules/banktransfers'
import { brandingthemes } from './modules/brandingthemes'
import { budgets } from './modules/budgets'
import { contacts } from './modules/contacts'
import { contactgroups } from './modules/contactgroups'
import { creditnotes } from './modules/creditnotes'
import { currencies } from './modules/currencies'
import { expenseclaims } from './modules/expenseclaims'
import { invoices } from './modules/invoices'
import { invoicereminders } from './modules/invoicereminders'
import { items } from './modules/items'
import { journals } from './modules/journals'
import { linkedtransactions } from './modules/linkedtransactions'
import { manualjournals } from './modules/manualjournals'
import { organisation } from './modules/organisation'
import { overpayments } from './modules/overpayments'
import { payments } from './modules/payments'
import { paymentservices } from './modules/paymentservices'
import { prepayments } from './modules/prepayments'
import { purchaseorders } from './modules/purchaseorders'
import { quotes } from './modules/quotes'
import { receipts } from './modules/receipts'
import { repeatinginvoices } from './modules/repeatinginvoices'
import { reports } from './modules/reports'
import { setup } from './modules/setup'
import { taxrates } from './modules/taxrates'
import { trackingcategories } from './modules/trackingcategories'
import { users } from './modules/users'

export const app = new Elysia()
  .use(accounts)
  .use(batchpayments)
  .use(banktransactions)
  .use(banktransfers)
  .use(brandingthemes)
  .use(budgets)
  .use(contacts)
  .use(contactgroups)
  .use(creditnotes)
  .use(currencies)
  .use(expenseclaims)
  .use(invoices)
  .use(invoicereminders)
  .use(items)
  .use(journals)
  .use(linkedtransactions)
  .use(manualjournals)
  .use(organisation)
  .use(overpayments)
  .use(payments)
  .use(paymentservices)
  .use(prepayments)
  .use(purchaseorders)
  .use(quotes)
  .use(receipts)
  .use(repeatinginvoices)
  .use(reports)
  .use(setup)
  .use(taxrates)
  .use(trackingcategories)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
