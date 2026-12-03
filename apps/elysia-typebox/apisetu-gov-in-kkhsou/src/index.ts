import { Elysia } from 'elysia'
import { pvcer } from './modules/pvcer'

export const app = new Elysia().use(pvcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
