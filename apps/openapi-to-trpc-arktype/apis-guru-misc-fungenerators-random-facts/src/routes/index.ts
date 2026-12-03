import { initTRPC } from '@trpc/server'
import { factRouter } from './fact'

const t = initTRPC.create()

export const appRouter = t.router({ fact: factRouter })
