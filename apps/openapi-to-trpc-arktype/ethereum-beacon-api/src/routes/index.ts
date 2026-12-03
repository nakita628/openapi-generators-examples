import { initTRPC } from '@trpc/server'
import { ethRouter } from './eth'

const t = initTRPC.create()

export const appRouter = t.router({ eth: ethRouter })
