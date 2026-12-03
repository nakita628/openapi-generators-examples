import { initTRPC } from '@trpc/server'
import { ocsRouter } from './ocs'
import { indexPhpRouter } from './index-php'
import { statusPhpRouter } from './status-php'

const t = initTRPC.create()

export const appRouter = t.router({
  ocs: ocsRouter,
  indexPhp: indexPhpRouter,
  statusPhp: statusPhpRouter,
})
