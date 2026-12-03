import { initTRPC } from '@trpc/server'
import { formsRouter } from './forms'

const t = initTRPC.create()

export const appRouter = t.router({ forms: formsRouter })
