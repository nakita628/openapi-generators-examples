import { Elysia } from 'elysia'
import { books } from './modules/books'
import { sentences } from './modules/sentences'

export const app = new Elysia().use(books).use(sentences)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
