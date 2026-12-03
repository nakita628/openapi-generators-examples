import { initTRPC } from '@trpc/server'
import { v1betaRouter } from './v1beta'
import { v1beta1Router } from './v1beta1'
import { v1Router } from './v1'
import { v2beta1Router } from './v2beta1'
import { v2Router } from './v2'

const t = initTRPC.create()

export const appRouter = t.router({
  v1beta: v1betaRouter,
  v1beta1: v1beta1Router,
  v1: v1Router,
  v2beta1: v2beta1Router,
  v2: v2Router,
})
