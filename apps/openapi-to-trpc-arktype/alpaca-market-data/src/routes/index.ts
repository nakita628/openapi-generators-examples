import { initTRPC } from '@trpc/server'
import { v1beta1Router } from './v1beta1'
import { v1beta3Router } from './v1beta3'
import { v1Router } from './v1'
import { v2Router } from './v2'
import { v3Router } from './v3'

const t = initTRPC.create()

export const appRouter = t.router({
  v1beta1: v1beta1Router,
  v1beta3: v1beta3Router,
  v1: v1Router,
  v2: v2Router,
  v3: v3Router,
})
