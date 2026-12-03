import { Elysia } from 'elysia'
import { addressesOutputformat } from './modules/addressesOutputformat'
import { intersections } from './modules/intersections'
import { occupants } from './modules/occupants'
import { sites } from './modules/sites'

export const app = new Elysia()
  .use(addressesOutputformat)
  .use(intersections)
  .use(occupants)
  .use(sites)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
