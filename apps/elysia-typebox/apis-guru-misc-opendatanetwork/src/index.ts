import { Elysia } from 'elysia'
import { data } from './modules/data'
import { entity } from './modules/entity'
import { search } from './modules/search'
import { suggest } from './modules/suggest'

export const app = new Elysia().use(data).use(entity).use(search).use(suggest)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
