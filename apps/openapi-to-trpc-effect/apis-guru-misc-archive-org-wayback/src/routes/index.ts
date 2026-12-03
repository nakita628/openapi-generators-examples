import { initTRPC } from '@trpc/server'
import { waybackRouter } from './wayback'

const t = initTRPC.create()

export const appRouter = t.router({ wayback: waybackRouter })
