import { initTRPC } from '@trpc/server'
import { archiveRouter } from './archive'
import { areaRouter } from './area'
import { clutterRouter } from './clutter'
import { interferenceRouter } from './interference'
import { meshRouter } from './mesh'
import { networkRouter } from './network'
import { pathRouter } from './path'
import { pointsRouter } from './points'

const t = initTRPC.create()

export const appRouter = t.router({
  archive: archiveRouter,
  area: areaRouter,
  clutter: clutterRouter,
  interference: interferenceRouter,
  mesh: meshRouter,
  network: networkRouter,
  path: pathRouter,
  points: pointsRouter,
})
