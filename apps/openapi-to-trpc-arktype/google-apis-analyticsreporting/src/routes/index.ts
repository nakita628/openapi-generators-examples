import { initTRPC } from '@trpc/server'
import { v4Router } from './v4'

const t = initTRPC.create()

export const appRouter = t.router({ v4: v4Router })
