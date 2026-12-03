import { initTRPC } from '@trpc/server'
import { listJsonRouter } from './list-json'
import { metricsJsonRouter } from './metrics-json'
import { providersJsonRouter } from './providers-json'
import { specsRouter } from './specs'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({
  listJson: listJsonRouter,
  metricsJson: metricsJsonRouter,
  providersJson: providersJsonRouter,
  specs: specsRouter,
  root: rootRouter,
})
