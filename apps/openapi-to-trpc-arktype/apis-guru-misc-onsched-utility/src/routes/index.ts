import { initTRPC } from '@trpc/server'
import { utilityRouter } from './utility'

const t = initTRPC.create()

export const appRouter = t.router({ utility: utilityRouter })
