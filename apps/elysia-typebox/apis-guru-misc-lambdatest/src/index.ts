import { Elysia } from 'elysia'
import { root } from './modules/root'
import { devices } from './modules/devices'
import { locations } from './modules/locations'
import { osBrowsers } from './modules/osBrowsers'
import { profiles } from './modules/profiles'
import { resolutions } from './modules/resolutions'
import { stop } from './modules/stop'
import { zip } from './modules/zip'

export const app = new Elysia()
  .use(root)
  .use(devices)
  .use(locations)
  .use(osBrowsers)
  .use(profiles)
  .use(resolutions)
  .use(stop)
  .use(zip)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
