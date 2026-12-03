import { initTRPC } from '@trpc/server'
import { claimsRouter } from './claims'
import { devicesRouter } from './devices'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  claims: claimsRouter,
  devices: devicesRouter,
  tags: tagsRouter,
})
