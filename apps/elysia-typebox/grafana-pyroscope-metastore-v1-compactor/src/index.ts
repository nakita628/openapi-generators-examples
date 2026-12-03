import { Elysia } from 'elysia'
import { metastoreV1Compactionservice } from './modules/metastoreV1Compactionservice'

export const app = new Elysia().use(metastoreV1Compactionservice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
