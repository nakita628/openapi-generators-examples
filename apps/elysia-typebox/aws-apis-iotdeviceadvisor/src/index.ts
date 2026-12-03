import { Elysia } from 'elysia'
import { suitedefinitions } from './modules/suitedefinitions'
import { endpoint } from './modules/endpoint'
import { suiteruns } from './modules/suiteruns'
import { tags } from './modules/tags'

export const app = new Elysia().use(suitedefinitions).use(endpoint).use(suiteruns).use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
