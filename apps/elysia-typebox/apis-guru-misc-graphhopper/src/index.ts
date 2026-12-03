import { Elysia } from 'elysia'
import { cluster } from './modules/cluster'
import { geocode } from './modules/geocode'
import { isochrone } from './modules/isochrone'
import { match } from './modules/match'
import { matrix } from './modules/matrix'
import { route } from './modules/route'
import { vrp } from './modules/vrp'

export const app = new Elysia()
  .use(cluster)
  .use(geocode)
  .use(isochrone)
  .use(match)
  .use(matrix)
  .use(route)
  .use(vrp)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
