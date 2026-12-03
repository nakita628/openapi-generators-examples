import { Elysia } from 'elysia'
import { channels } from './modules/channels'
import { harvestJobs } from './modules/harvestJobs'
import { originEndpoints } from './modules/originEndpoints'
import { tags } from './modules/tags'

export const app = new Elysia().use(channels).use(harvestJobs).use(originEndpoints).use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
