import { initTRPC } from '@trpc/server'
import { v2betaRouter } from './v2beta'

const t = initTRPC.create()

export const appRouter = t.router({ v2beta: v2betaRouter })
