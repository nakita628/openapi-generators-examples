import { Elysia } from 'elysia'
import { contentJson } from './modules/contentJson'

export const app = new Elysia().use(contentJson)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
