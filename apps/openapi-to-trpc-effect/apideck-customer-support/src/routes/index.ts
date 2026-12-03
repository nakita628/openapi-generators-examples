import { initTRPC } from '@trpc/server'
import { customerSupportRouter } from './customer-support'

const t = initTRPC.create()

export const appRouter = t.router({ customerSupport: customerSupportRouter })
