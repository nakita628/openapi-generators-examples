import { initTRPC } from '@trpc/server'
import { leadRouter } from './lead'

const t = initTRPC.create()

export const appRouter = t.router({ lead: leadRouter })
