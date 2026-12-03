import { initTRPC } from '@trpc/server'
import { requestRouter } from './request'

const t = initTRPC.create()

export const appRouter = t.router({ request: requestRouter })
