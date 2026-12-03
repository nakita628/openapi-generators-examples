import { initTRPC } from '@trpc/server'
import { clusterRouter } from './cluster'
import { geocodeRouter } from './geocode'
import { isochroneRouter } from './isochrone'
import { matchRouter } from './match'
import { matrixRouter } from './matrix'
import { routeRouter } from './route'
import { vrpRouter } from './vrp'

const t = initTRPC.create()

export const appRouter = t.router({
  cluster: clusterRouter,
  geocode: geocodeRouter,
  isochrone: isochroneRouter,
  match: matchRouter,
  matrix: matrixRouter,
  route: routeRouter,
  vrp: vrpRouter,
})
