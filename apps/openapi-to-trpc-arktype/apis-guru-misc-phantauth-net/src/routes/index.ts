import { initTRPC } from '@trpc/server'
import { clientRouter } from './client'
import { domainRouter } from './domain'
import { fleetRouter } from './fleet'
import { teamRouter } from './team'
import { tenantRouter } from './tenant'
import { userRouter } from './user'

const t = initTRPC.create()

export const appRouter = t.router({
  client: clientRouter,
  domain: domainRouter,
  fleet: fleetRouter,
  team: teamRouter,
  tenant: tenantRouter,
  user: userRouter,
})
