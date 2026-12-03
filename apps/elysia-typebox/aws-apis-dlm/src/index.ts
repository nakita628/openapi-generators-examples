import { Elysia } from 'elysia'
import { policies } from './modules/policies'
import { tags } from './modules/tags'

export const app = new Elysia().use(policies).use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
