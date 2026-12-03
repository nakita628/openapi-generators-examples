import { initTRPC } from '@trpc/server'
import { hrisRouter } from './hris'

const t = initTRPC.create()

export const appRouter = t.router({ hris: hrisRouter })
