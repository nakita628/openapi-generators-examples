import { Elysia } from 'elysia'
import { archive } from './modules/archive'
import { area } from './modules/area'
import { clutter } from './modules/clutter'
import { interference } from './modules/interference'
import { mesh } from './modules/mesh'
import { network } from './modules/network'
import { path } from './modules/path'
import { points } from './modules/points'

export const app = new Elysia()
  .use(archive)
  .use(area)
  .use(clutter)
  .use(interference)
  .use(mesh)
  .use(network)
  .use(path)
  .use(points)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
