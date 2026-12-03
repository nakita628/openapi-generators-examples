import { initTRPC } from '@trpc/server'
import { travelRouter } from './travel'

const t = initTRPC.create()

export const appRouter = t.router({ travel: travelRouter })
