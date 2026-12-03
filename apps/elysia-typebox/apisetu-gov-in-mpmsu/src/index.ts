import { Elysia } from 'elysia'
import { micer } from './modules/micer'
import { pvcer } from './modules/pvcer'

export const app = new Elysia().use(micer).use(pvcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
