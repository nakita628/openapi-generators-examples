import { initTRPC } from '@trpc/server'
import { hooksRouter } from './hooks'

const t = initTRPC.create()

export const appRouter = t.router({ hooks: hooksRouter })
