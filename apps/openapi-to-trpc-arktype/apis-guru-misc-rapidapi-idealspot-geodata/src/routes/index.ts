import { initTRPC } from '@trpc/server'
import { dataRouter } from './data'
import { geometriesRouter } from './geometries'
import { trafficRouter } from './traffic'

const t = initTRPC.create()

export const appRouter = t.router({
  data: dataRouter,
  geometries: geometriesRouter,
  traffic: trafficRouter,
})
