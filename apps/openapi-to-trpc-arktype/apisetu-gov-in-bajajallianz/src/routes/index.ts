import { initTRPC } from '@trpc/server'
import { cripcRouter } from './cripc'
import { cvipcRouter } from './cvipc'
import { cyipcRouter } from './cyipc'
import { hlipcRouter } from './hlipc'
import { hmipcRouter } from './hmipc'
import { tripcRouter } from './tripc'
import { twipcRouter } from './twipc'

const t = initTRPC.create()

export const appRouter = t.router({
  cripc: cripcRouter,
  cvipc: cvipcRouter,
  cyipc: cyipcRouter,
  hlipc: hlipcRouter,
  hmipc: hmipcRouter,
  tripc: tripcRouter,
  twipc: twipcRouter,
})
