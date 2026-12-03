import { initTRPC } from '@trpc/server'
import { v1Router } from './v1'
import { publicRouter } from './public'

const t = initTRPC.create()

export const appRouter = t.router({ v1: v1Router, public: publicRouter })
