import { initTRPC } from '@trpc/server'
import { foodRouter } from './food'

const t = initTRPC.create()

export const appRouter = t.router({ food: foodRouter })
