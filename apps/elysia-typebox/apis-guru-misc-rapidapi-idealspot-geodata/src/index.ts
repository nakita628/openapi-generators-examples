import { Elysia } from 'elysia'
import { data } from './modules/data'
import { geometries } from './modules/geometries'
import { traffic } from './modules/traffic'

export const app = new Elysia().use(data).use(geometries).use(traffic)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
