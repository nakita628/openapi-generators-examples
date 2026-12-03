import { Elysia } from 'elysia'
import { indexes } from './modules/indexes'
import { collections } from './modules/collections'
import { backups } from './modules/backups'
import { restoreJobs } from './modules/restoreJobs'

export const app = new Elysia().use(indexes).use(collections).use(backups).use(restoreJobs)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
