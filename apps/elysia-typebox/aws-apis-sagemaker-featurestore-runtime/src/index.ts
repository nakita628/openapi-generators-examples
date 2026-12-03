import { Elysia } from 'elysia'
import { batchgetrecord } from './modules/batchgetrecord'
import { featuregroup } from './modules/featuregroup'

export const app = new Elysia().use(batchgetrecord).use(featuregroup)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
