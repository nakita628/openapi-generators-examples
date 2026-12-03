import { initTRPC } from '@trpc/server'
import { infoRouter } from './info'
import { linksRouter } from './links'
import { referencesRouter } from './references'
import { structuresRouter } from './structures'
import { versionsRouter } from './versions'

const t = initTRPC.create()

export const appRouter = t.router({
  info: infoRouter,
  links: linksRouter,
  references: referencesRouter,
  structures: structuresRouter,
  versions: versionsRouter,
})
