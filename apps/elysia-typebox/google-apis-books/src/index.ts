import { Elysia } from 'elysia'
import { books } from './modules/books'

export const app = new Elysia().use(books)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
