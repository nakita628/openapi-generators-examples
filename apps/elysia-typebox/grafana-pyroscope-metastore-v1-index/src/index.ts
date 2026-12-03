import { Elysia } from 'elysia'
import { metastoreV1Indexservice } from './modules/metastoreV1Indexservice'

export const app = new Elysia().use(metastoreV1Indexservice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
