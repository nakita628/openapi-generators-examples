import { initTRPC } from '@trpc/server'
import { cripcRouter } from './cripc'
import { cvipcRouter } from './cvipc'
import { hlipcRouter } from './hlipc'
import { hmipcRouter } from './hmipc'
import { miipcRouter } from './miipc'
import { tripcRouter } from './tripc'
import { twipcRouter } from './twipc'

const t = initTRPC.create()

export const appRouter = t.router({
  cripc: cripcRouter,
  cvipc: cvipcRouter,
  hlipc: hlipcRouter,
  hmipc: hmipcRouter,
  miipc: miipcRouter,
  tripc: tripcRouter,
  twipc: twipcRouter,
})
