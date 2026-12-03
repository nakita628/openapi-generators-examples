import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { collectionsRouter } from './collections'
import { deploymentsRouter } from './deployments'
import { filesRouter } from './files'
import { hardwareRouter } from './hardware'
import { modelsRouter } from './models'
import { predictionsRouter } from './predictions'
import { searchRouter } from './search'
import { trainingsRouter } from './trainings'
import { webhooksRouter } from './webhooks'

const t = initTRPC.create()

export const appRouter = t.router({
  account: accountRouter,
  collections: collectionsRouter,
  deployments: deploymentsRouter,
  files: filesRouter,
  hardware: hardwareRouter,
  models: modelsRouter,
  predictions: predictionsRouter,
  search: searchRouter,
  trainings: trainingsRouter,
  webhooks: webhooksRouter,
})
