import { Elysia } from 'elysia'
import { read } from './modules/read'
import { recognizetext } from './modules/recognizetext'
import { textoperations } from './modules/textoperations'

export const app = new Elysia().use(read).use(recognizetext).use(textoperations)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
