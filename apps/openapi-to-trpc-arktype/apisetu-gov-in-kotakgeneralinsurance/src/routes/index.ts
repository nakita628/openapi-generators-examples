import { initTRPC } from '@trpc/server'
import { cripcRouter } from './cripc'
import { cvipcRouter } from './cvipc'
import { gicerRouter } from './gicer'
import { hlipcRouter } from './hlipc'
import { hmipcRouter } from './hmipc'
import { twipcRouter } from './twipc'

const t = initTRPC.create()

export const appRouter = t.router({
  cripc: cripcRouter,
  cvipc: cvipcRouter,
  gicer: gicerRouter,
  hlipc: hlipcRouter,
  hmipc: hmipcRouter,
  twipc: twipcRouter,
})
