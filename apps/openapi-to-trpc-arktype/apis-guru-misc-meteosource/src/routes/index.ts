import { initTRPC } from '@trpc/server'
import { airQualityRouter } from './air-quality'
import { findPlacesRouter } from './find-places'
import { findPlacesPrefixRouter } from './find-places-prefix'
import { mapRouter } from './map'
import { nearestPlaceRouter } from './nearest-place'
import { pointRouter } from './point'
import { timeMachineRouter } from './time-machine'

const t = initTRPC.create()

export const appRouter = t.router({
  airQuality: airQualityRouter,
  findPlaces: findPlacesRouter,
  findPlacesPrefix: findPlacesPrefixRouter,
  map: mapRouter,
  nearestPlace: nearestPlaceRouter,
  point: pointRouter,
  timeMachine: timeMachineRouter,
})
