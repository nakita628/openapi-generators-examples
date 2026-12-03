import { initTRPC } from '@trpc/server'
import { v1Router } from './v1'
import { v2Router } from './v2'
import { docsRouter } from './docs'

const t = initTRPC.create()

export const appRouter = t.router({ v1: v1Router, v2: v2Router, docs: docsRouter })
