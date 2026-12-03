import { initTRPC } from '@trpc/server'
import { v2beta1Router } from './v2beta1'

const t = initTRPC.create()

export const appRouter = t.router({ v2beta1: v2beta1Router })
