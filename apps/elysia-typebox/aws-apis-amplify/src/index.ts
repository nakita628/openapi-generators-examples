import { Elysia } from 'elysia'
import { apps } from './modules/apps'
import { webhooks } from './modules/webhooks'
import { artifacts } from './modules/artifacts'
import { tags } from './modules/tags'

export const app = new Elysia().use(apps).use(webhooks).use(artifacts).use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
