import { initTRPC } from '@trpc/server'
import { locationRouter } from './location'

const t = initTRPC.create()

export const appRouter = t.router({ location: locationRouter })
