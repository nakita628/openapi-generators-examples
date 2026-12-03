import { initTRPC } from '@trpc/server'
import { appsRouter } from './apps'
import { customGatewayRouter } from './custom-gateway'
import { developerAccountsRouter } from './developer-accounts'
import { developersRouter } from './developers'
import { eventsRouter } from './events'
import { filesRouter } from './files'
import { marketsRouter } from './markets'
import { ownershipRouter } from './ownership'
import { permissionRouter } from './permission'
import { reviewsRouter } from './reviews'
import { statsRouter } from './stats'
import { stripeGatewayRouter } from './stripe-gateway'
import { transactionsRouter } from './transactions'
import { userAccountsRouter } from './user-accounts'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  apps: appsRouter,
  customGateway: customGatewayRouter,
  developerAccounts: developerAccountsRouter,
  developers: developersRouter,
  events: eventsRouter,
  files: filesRouter,
  markets: marketsRouter,
  ownership: ownershipRouter,
  permission: permissionRouter,
  reviews: reviewsRouter,
  stats: statsRouter,
  stripeGateway: stripeGatewayRouter,
  transactions: transactionsRouter,
  userAccounts: userAccountsRouter,
  users: usersRouter,
})
