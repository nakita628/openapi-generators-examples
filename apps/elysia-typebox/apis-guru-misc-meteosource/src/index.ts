import { Elysia } from 'elysia'
import { airQuality } from './modules/airQuality'
import { findPlaces } from './modules/findPlaces'
import { findPlacesPrefix } from './modules/findPlacesPrefix'
import { map } from './modules/map'
import { nearestPlace } from './modules/nearestPlace'
import { point } from './modules/point'
import { timeMachine } from './modules/timeMachine'

export const app = new Elysia()
  .use(airQuality)
  .use(findPlaces)
  .use(findPlacesPrefix)
  .use(map)
  .use(nearestPlace)
  .use(point)
  .use(timeMachine)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
