import { initTRPC } from '@trpc/server'
import { v1beta1Router } from './v1beta1'

const t = initTRPC.create()

export const appRouter = t.router({ v1beta1: v1beta1Router })
