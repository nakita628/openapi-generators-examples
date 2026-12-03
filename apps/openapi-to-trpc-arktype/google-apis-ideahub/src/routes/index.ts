import { initTRPC } from '@trpc/server'
import { v1alphaRouter } from './v1alpha'

const t = initTRPC.create()

export const appRouter = t.router({ v1alpha: v1alphaRouter })
