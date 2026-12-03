import { initTRPC } from '@trpc/server'
import { activityRouter } from './activity'
import { healthRouter } from './health'
import { heartbeatRouter } from './heartbeat'
import { metricsRouter } from './metrics'
import { vaultsRouter } from './vaults'

const t = initTRPC.create()

export const appRouter = t.router({
  activity: activityRouter,
  health: healthRouter,
  heartbeat: heartbeatRouter,
  metrics: metricsRouter,
  vaults: vaultsRouter,
})
