import { Elysia } from 'elysia'
import { metastoreV1Tenantservice } from './modules/metastoreV1Tenantservice'

export const app = new Elysia().use(metastoreV1Tenantservice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
