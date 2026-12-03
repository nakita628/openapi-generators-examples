import { initTRPC } from '@trpc/server'
import { helloRouter } from './hello'

const t = initTRPC.create()

export const appRouter = t.router({ hello: helloRouter })
