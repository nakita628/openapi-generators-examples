import { initTRPC } from '@trpc/server'
import { ordersRouter } from './orders'

const t = initTRPC.create()

export const appRouter = t.router({ orders: ordersRouter })
