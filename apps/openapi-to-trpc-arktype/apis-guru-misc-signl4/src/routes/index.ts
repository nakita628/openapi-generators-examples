import { initTRPC } from '@trpc/server'
import { alertsRouter } from './alerts'
import { categoriesRouter } from './categories'
import { eventsRouter } from './events'
import { prepaidRouter } from './prepaid'
import { scriptsRouter } from './scripts'
import { subscriptionsRouter } from './subscriptions'
import { teamsRouter } from './teams'
import { usersRouter } from './users'
import { webhooksRouter } from './webhooks'

const t = initTRPC.create()

export const appRouter = t.router({
  alerts: alertsRouter,
  categories: categoriesRouter,
  events: eventsRouter,
  prepaid: prepaidRouter,
  scripts: scriptsRouter,
  subscriptions: subscriptionsRouter,
  teams: teamsRouter,
  users: usersRouter,
  webhooks: webhooksRouter,
})
