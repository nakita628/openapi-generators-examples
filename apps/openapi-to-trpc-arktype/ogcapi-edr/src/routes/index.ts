import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { conformanceRouter } from './conformance'
import { collectionsRouter } from './collections'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  conformance: conformanceRouter,
  collections: collectionsRouter,
})
