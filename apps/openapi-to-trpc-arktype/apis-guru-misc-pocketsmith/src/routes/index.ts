import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { attachmentsRouter } from './attachments'
import { categoriesRouter } from './categories'
import { currenciesRouter } from './currencies'
import { eventsRouter } from './events'
import { institutionsRouter } from './institutions'
import { meRouter } from './me'
import { scenariosRouter } from './scenarios'
import { timeZonesRouter } from './time-zones'
import { transactionAccountsRouter } from './transaction-accounts'
import { transactionsRouter } from './transactions'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  accounts: accountsRouter,
  attachments: attachmentsRouter,
  categories: categoriesRouter,
  currencies: currenciesRouter,
  events: eventsRouter,
  institutions: institutionsRouter,
  me: meRouter,
  scenarios: scenariosRouter,
  timeZones: timeZonesRouter,
  transactionAccounts: transactionAccountsRouter,
  transactions: transactionsRouter,
  users: usersRouter,
})
