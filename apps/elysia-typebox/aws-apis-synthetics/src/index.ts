import { Elysia } from 'elysia'
import { group } from './modules/group'
import { canary } from './modules/canary'
import { canaries } from './modules/canaries'
import { runtimeVersions } from './modules/runtimeVersions'
import { resource } from './modules/resource'
import { groups } from './modules/groups'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(group)
  .use(canary)
  .use(canaries)
  .use(runtimeVersions)
  .use(resource)
  .use(groups)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
