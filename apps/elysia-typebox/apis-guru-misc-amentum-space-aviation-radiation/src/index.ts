import { Elysia } from 'elysia'
import { cari7 } from './modules/cari7'
import { parma } from './modules/parma'
import { route } from './modules/route'

export const app = new Elysia().use(cari7).use(parma).use(route)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
