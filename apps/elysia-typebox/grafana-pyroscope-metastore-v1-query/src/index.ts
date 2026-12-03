import { Elysia } from 'elysia'
import { metastoreV1Metadataqueryservice } from './modules/metastoreV1Metadataqueryservice'

export const app = new Elysia().use(metastoreV1Metadataqueryservice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
