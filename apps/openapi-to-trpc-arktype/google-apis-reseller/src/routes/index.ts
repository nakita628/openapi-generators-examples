import { initTRPC } from '@trpc/server'
import { appsRouter } from './apps'

const t = initTRPC.create()

export const appRouter = t.router({ apps: appsRouter })
