import { initTRPC } from '@trpc/server'
import { ofrepRouter } from './ofrep'

const t = initTRPC.create()

export const appRouter = t.router({ ofrep: ofrepRouter })
