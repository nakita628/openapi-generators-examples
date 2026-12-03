import { initTRPC } from '@trpc/server'
import { numbersRouter } from './numbers'

const t = initTRPC.create()

export const appRouter = t.router({ numbers: numbersRouter })
