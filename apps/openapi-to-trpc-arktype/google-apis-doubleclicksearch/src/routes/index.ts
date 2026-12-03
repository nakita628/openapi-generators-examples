import { initTRPC } from '@trpc/server'
import { doubleclicksearchRouter } from './doubleclicksearch'

const t = initTRPC.create()

export const appRouter = t.router({ doubleclicksearch: doubleclicksearchRouter })
