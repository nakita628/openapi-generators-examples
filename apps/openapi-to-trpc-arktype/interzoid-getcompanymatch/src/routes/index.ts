import { initTRPC } from '@trpc/server'
import { getcompanymatchRouter } from './getcompanymatch'

const t = initTRPC.create()

export const appRouter = t.router({ getcompanymatch: getcompanymatchRouter })
