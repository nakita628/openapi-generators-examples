import { Elysia } from 'elysia'
import { search } from './modules/search'

export const app = new Elysia().use(search)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
