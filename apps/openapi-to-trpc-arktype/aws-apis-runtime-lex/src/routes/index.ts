import { initTRPC } from '@trpc/server'
import { botRouter } from './bot'

const t = initTRPC.create()

export const appRouter = t.router({ bot: botRouter })
