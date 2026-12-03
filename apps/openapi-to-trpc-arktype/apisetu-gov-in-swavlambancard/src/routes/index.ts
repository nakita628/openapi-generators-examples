import { initTRPC } from '@trpc/server'
import { dpicrRouter } from './dpicr'
import { govidRouter } from './govid'

const t = initTRPC.create()

export const appRouter = t.router({ dpicr: dpicrRouter, govid: govidRouter })
