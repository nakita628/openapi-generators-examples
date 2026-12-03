import { Elysia } from 'elysia'
import { domains } from './modules/domains'
import { templates } from './modules/templates'
import { integrations } from './modules/integrations'
import { tags } from './modules/tags'

export const app = new Elysia().use(domains).use(templates).use(integrations).use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
