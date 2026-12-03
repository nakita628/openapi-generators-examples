import { initTRPC } from '@trpc/server'
import { querierV1QuerierServiceRouter } from './querier-v1-querier-service'

const t = initTRPC.create()

export const appRouter = t.router({ querierV1QuerierService: querierV1QuerierServiceRouter })
