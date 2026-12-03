import { initTRPC } from '@trpc/server'
import { socerRouter } from './socer'

const t = initTRPC.create()

export const appRouter = t.router({ socer: socerRouter })
