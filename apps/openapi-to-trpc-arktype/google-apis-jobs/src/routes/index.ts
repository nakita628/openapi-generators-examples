import { initTRPC } from '@trpc/server'
import { v3p1beta1Router } from './v3p1beta1'

const t = initTRPC.create()

export const appRouter = t.router({ v3p1beta1: v3p1beta1Router })
