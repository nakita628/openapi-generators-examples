import { initTRPC } from '@trpc/server'
import { enmRouter } from './enm'
import { selectRouter } from './select'

const t = initTRPC.create()

export const appRouter = t.router({ enm: enmRouter, select: selectRouter })
