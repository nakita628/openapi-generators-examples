import { Elysia } from 'elysia'
import { search } from './modules/search'
import { searchperpackage } from './modules/searchperpackage'

export const app = new Elysia().use(search).use(searchperpackage)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
