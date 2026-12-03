import { Elysia } from 'elysia'
import { arr } from './modules/arr'
import { databases } from './modules/databases'
import { health } from './modules/health'
import { status } from './modules/status'
import { openapiJson } from './modules/openapiJson'
import { jobs } from './modules/jobs'
import { backups } from './modules/backups'
import { announcements } from './modules/announcements'

export const app = new Elysia()
  .use(arr)
  .use(databases)
  .use(health)
  .use(status)
  .use(openapiJson)
  .use(jobs)
  .use(backups)
  .use(announcements)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
