import { initTRPC } from '@trpc/server'
import { gmailRouter } from './gmail'

const t = initTRPC.create()

export const appRouter = t.router({ gmail: gmailRouter })
