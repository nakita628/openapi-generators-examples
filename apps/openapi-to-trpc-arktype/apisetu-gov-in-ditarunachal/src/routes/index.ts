import { initTRPC } from '@trpc/server'
import { ilpmtRouter } from './ilpmt'

const t = initTRPC.create()

export const appRouter = t.router({ ilpmt: ilpmtRouter })
