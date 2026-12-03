import { initTRPC } from '@trpc/server'
import { indexesRouter } from './indexes'
import { collectionsRouter } from './collections'
import { backupsRouter } from './backups'
import { restoreJobsRouter } from './restore-jobs'

const t = initTRPC.create()

export const appRouter = t.router({
  indexes: indexesRouter,
  collections: collectionsRouter,
  backups: backupsRouter,
  restoreJobs: restoreJobsRouter,
})
