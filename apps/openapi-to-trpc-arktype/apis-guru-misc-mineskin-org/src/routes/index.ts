import { initTRPC } from '@trpc/server'
import { generateRouter } from './generate'
import { getRouter } from './get'
import { validateRouter } from './validate'

const t = initTRPC.create()

export const appRouter = t.router({
  generate: generateRouter,
  get: getRouter,
  validate: validateRouter,
})
