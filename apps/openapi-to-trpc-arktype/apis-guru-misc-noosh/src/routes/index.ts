import { initTRPC } from '@trpc/server'
import { _11Router } from './11'
import { v1Router } from './v1'

const t = initTRPC.create()

export const appRouter = t.router({ _11: _11Router, v1: v1Router })
