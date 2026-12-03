import { initTRPC } from '@trpc/server'
import { mostemailedRouter } from './mostemailed'
import { mostsharedRouter } from './mostshared'
import { mostviewedRouter } from './mostviewed'

const t = initTRPC.create()

export const appRouter = t.router({
  mostemailed: mostemailedRouter,
  mostshared: mostsharedRouter,
  mostviewed: mostviewedRouter,
})
