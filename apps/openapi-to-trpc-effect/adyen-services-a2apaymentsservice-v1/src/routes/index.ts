import { initTRPC } from '@trpc/server'
import { idealRouter } from './ideal'
import { paymentsRouter } from './payments'

const t = initTRPC.create()

export const appRouter = t.router({ ideal: idealRouter, payments: paymentsRouter })
