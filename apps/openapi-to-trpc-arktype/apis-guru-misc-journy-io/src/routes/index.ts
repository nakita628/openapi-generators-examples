import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { eventsRouter } from './events'
import { linkRouter } from './link'
import { propertiesRouter } from './properties'
import { segmentsRouter } from './segments'
import { trackRouter } from './track'
import { trackingRouter } from './tracking'
import { usersRouter } from './users'
import { validateRouter } from './validate'

const t = initTRPC.create()

export const appRouter = t.router({
  accounts: accountsRouter,
  events: eventsRouter,
  link: linkRouter,
  properties: propertiesRouter,
  segments: segmentsRouter,
  track: trackRouter,
  tracking: trackingRouter,
  users: usersRouter,
  validate: validateRouter,
})
