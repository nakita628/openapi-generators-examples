import { initTRPC } from '@trpc/server'
import { cemstRouter } from './cemst'
import { cfmstRouter } from './cfmst'
import { hscerRouter } from './hscer'
import { micerRouter } from './micer'
import { sscerRouter } from './sscer'

const t = initTRPC.create()

export const appRouter = t.router({
  cemst: cemstRouter,
  cfmst: cfmstRouter,
  hscer: hscerRouter,
  micer: micerRouter,
  sscer: sscerRouter,
})
