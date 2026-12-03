import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { hooksRouter } from './hooks'

const t = initTRPC.create()

export const appRouter = t.router({ api: apiRouter, hooks: hooksRouter })
