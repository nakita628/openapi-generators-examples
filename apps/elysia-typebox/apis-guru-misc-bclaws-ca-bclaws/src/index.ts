import { Elysia } from 'elysia'
import { content } from './modules/content'
import { document } from './modules/document'
import { search } from './modules/search'

export const app = new Elysia().use(content).use(document).use(search)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
