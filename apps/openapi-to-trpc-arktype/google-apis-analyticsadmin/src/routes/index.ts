import { initTRPC } from '@trpc/server'
import { v1betaRouter } from './v1beta'

const t = initTRPC.create()

export const appRouter = t.router({ v1beta: v1betaRouter })
