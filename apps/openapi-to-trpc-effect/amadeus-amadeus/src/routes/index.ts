import { initTRPC } from '@trpc/server'
import { shoppingRouter } from './shopping'

const t = initTRPC.create()

export const appRouter = t.router({ shopping: shoppingRouter })
