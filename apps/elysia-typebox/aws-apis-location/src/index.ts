import { Elysia } from 'elysia'
import { tracking } from './modules/tracking'
import { geofencing } from './modules/geofencing'
import { routes } from './modules/routes'
import { metadata } from './modules/metadata'
import { maps } from './modules/maps'
import { places } from './modules/places'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(tracking)
  .use(geofencing)
  .use(routes)
  .use(metadata)
  .use(maps)
  .use(places)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
