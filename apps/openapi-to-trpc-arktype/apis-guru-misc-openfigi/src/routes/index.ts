import { initTRPC } from '@trpc/server'
import { mappingRouter } from './mapping'

const t = initTRPC.create()

export const appRouter = t.router({ mapping: mappingRouter })
