import { initTRPC } from '@trpc/server'
import { bulkRouter } from './bulk'
import { childrenRouter } from './children'
import { infoRouter } from './info'
import { lookupRouter } from './lookup'
import { parentsRouter } from './parents'
import { sessionRouter } from './session'
import { statsRouter } from './stats'

const t = initTRPC.create()

export const appRouter = t.router({
  bulk: bulkRouter,
  children: childrenRouter,
  info: infoRouter,
  lookup: lookupRouter,
  parents: parentsRouter,
  session: sessionRouter,
  stats: statsRouter,
})
