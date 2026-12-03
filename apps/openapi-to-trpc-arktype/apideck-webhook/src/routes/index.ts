import { initTRPC } from '@trpc/server'
import { webhookRouter } from './webhook'

const t = initTRPC.create()

export const appRouter = t.router({ webhook: webhookRouter })
