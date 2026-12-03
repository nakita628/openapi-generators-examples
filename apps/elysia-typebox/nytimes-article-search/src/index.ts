import { Elysia } from 'elysia'
import { articlesearchJson } from './modules/articlesearchJson'

export const app = new Elysia().use(articlesearchJson)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
