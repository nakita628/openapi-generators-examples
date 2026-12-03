import { Elysia } from 'elysia'
import { directionsOutputformat } from './modules/directionsOutputformat'
import { distanceOutputformat } from './modules/distanceOutputformat'
import { distance } from './modules/distance'
import { optimaldirectionsOutputformat } from './modules/optimaldirectionsOutputformat'
import { optimalrouteOutputformat } from './modules/optimalrouteOutputformat'
import { routeOutputformat } from './modules/routeOutputformat'
import { truck } from './modules/truck'

export const app = new Elysia()
  .use(directionsOutputformat)
  .use(distanceOutputformat)
  .use(distance)
  .use(optimaldirectionsOutputformat)
  .use(optimalrouteOutputformat)
  .use(routeOutputformat)
  .use(truck)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
