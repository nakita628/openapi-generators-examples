import { initTRPC } from '@trpc/server'
import { badgeRouter } from './badge'
import { convertRouter } from './convert'
import { statusRouter } from './status'
import { validateRouter } from './validate'

const t = initTRPC.create()

export const appRouter = t.router({
  badge: badgeRouter,
  convert: convertRouter,
  status: statusRouter,
  validate: validateRouter,
})
