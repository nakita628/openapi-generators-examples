import { initTRPC } from '@trpc/server'
import { v1Router } from './v1'
import { v2beta1Router } from './v2beta1'
import { v2Router } from './v2'
import { v3Router } from './v3'

const t = initTRPC.create()

export const appRouter = t.router({
  v1: v1Router,
  v2beta1: v2beta1Router,
  v2: v2Router,
  v3: v3Router,
})
