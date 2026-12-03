import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { analysesRouter } from './analyses'
import { codereviewsRouter } from './codereviews'
import { issuesRouter } from './issues'
import { openapiRouter } from './openapi'
import { operationsRouter } from './operations'
import { projectsRouter } from './projects'
import { queryjobsRouter } from './queryjobs'
import { snapshotsRouter } from './snapshots'
import { systemRouter } from './system'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  analyses: analysesRouter,
  codereviews: codereviewsRouter,
  issues: issuesRouter,
  openapi: openapiRouter,
  operations: operationsRouter,
  projects: projectsRouter,
  queryjobs: queryjobsRouter,
  snapshots: snapshotsRouter,
  system: systemRouter,
})
