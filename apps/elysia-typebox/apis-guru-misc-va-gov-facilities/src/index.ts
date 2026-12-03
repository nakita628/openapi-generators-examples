import { Elysia } from 'elysia'
import { facilities } from './modules/facilities'
import { ids } from './modules/ids'
import { nearby } from './modules/nearby'

export const app = new Elysia().use(facilities).use(ids).use(nearby)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
