import { initTRPC } from '@trpc/server'
import { v20190125Router } from './v20190125'

const t = initTRPC.create()

export const appRouter = t.router({ v20190125: v20190125Router })
