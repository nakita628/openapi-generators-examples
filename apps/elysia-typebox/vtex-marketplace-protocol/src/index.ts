import { Elysia } from 'elysia'
import { api } from './modules/api'
import { portalVtexcommercestableComBr } from './modules/portalVtexcommercestableComBr'
import { pvt } from './modules/pvt'

export const app = new Elysia().use(api).use(portalVtexcommercestableComBr).use(pvt)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
