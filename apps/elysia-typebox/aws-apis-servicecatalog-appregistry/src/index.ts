import { Elysia } from 'elysia'
import { applications } from './modules/applications'
import { attributeGroups } from './modules/attributeGroups'
import { configuration } from './modules/configuration'
import { tags } from './modules/tags'
import { sync } from './modules/sync'

export const app = new Elysia()
  .use(applications)
  .use(attributeGroups)
  .use(configuration)
  .use(tags)
  .use(sync)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
