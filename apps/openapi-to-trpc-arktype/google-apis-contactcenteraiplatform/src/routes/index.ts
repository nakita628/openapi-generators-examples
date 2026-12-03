import { initTRPC } from '@trpc/server'
import { v1alpha1Router } from './v1alpha1'

const t = initTRPC.create()

export const appRouter = t.router({ v1alpha1: v1alpha1Router })
