import { initTRPC } from '@trpc/server'
import { v1alpha2Router } from './v1alpha2'

const t = initTRPC.create()

export const appRouter = t.router({ v1alpha2: v1alpha2Router })
