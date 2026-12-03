import { initTRPC } from '@trpc/server'
import { adminRouter } from './admin'
import { healthRouter } from './health'
import { namespacesRouter } from './namespaces'
import { oplRouter } from './opl'
import { relationTuplesRouter } from './relation-tuples'
import { versionRouter } from './version'

const t = initTRPC.create()

export const appRouter = t.router({
  admin: adminRouter,
  health: healthRouter,
  namespaces: namespacesRouter,
  opl: oplRouter,
  relationTuples: relationTuplesRouter,
  version: versionRouter,
})
