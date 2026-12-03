import { initTRPC } from '@trpc/server'
import { atsRouter } from './ats'

const t = initTRPC.create()

export const appRouter = t.router({ ats: atsRouter })
