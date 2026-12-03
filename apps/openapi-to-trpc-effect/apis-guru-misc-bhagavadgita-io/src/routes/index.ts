import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { authRouter } from './auth'

const t = initTRPC.create()

export const appRouter = t.router({ api: apiRouter, auth: authRouter })
