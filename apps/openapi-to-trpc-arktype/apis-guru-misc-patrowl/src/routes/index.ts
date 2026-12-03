import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { cleanRouter } from './clean'
import { getfindingsRouter } from './getfindings'
import { infoRouter } from './info'
import { livenessRouter } from './liveness'
import { readinessRouter } from './readiness'
import { reloadconfigRouter } from './reloadconfig'
import { startscanRouter } from './startscan'
import { statusRouter } from './status'
import { stopRouter } from './stop'
import { stopscansRouter } from './stopscans'
import { testRouter } from './test'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  clean: cleanRouter,
  getfindings: getfindingsRouter,
  info: infoRouter,
  liveness: livenessRouter,
  readiness: readinessRouter,
  reloadconfig: reloadconfigRouter,
  startscan: startscanRouter,
  status: statusRouter,
  stop: stopRouter,
  stopscans: stopscansRouter,
  test: testRouter,
})
