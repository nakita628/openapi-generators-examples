import { initTRPC } from '@trpc/server'
import { activityRouter } from './activity'
import { vaultsRouter } from './vaults'
import { heartbeatRouter } from './heartbeat'
import { healthRouter } from './health'
import { metricsRouter } from './metrics'

const t = initTRPC.create()

export const appRouter = t.router({
  activity: activityRouter,
  vaults: vaultsRouter,
  heartbeat: heartbeatRouter,
  health: healthRouter,
  metrics: metricsRouter,
})
