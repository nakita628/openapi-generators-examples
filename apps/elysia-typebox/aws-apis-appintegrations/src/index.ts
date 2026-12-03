import { Elysia } from 'elysia'
import { dataintegrations } from './modules/dataintegrations'
import { eventintegrations } from './modules/eventintegrations'
import { tags } from './modules/tags'

export const app = new Elysia().use(dataintegrations).use(eventintegrations).use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
