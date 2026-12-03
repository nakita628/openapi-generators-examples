import { Elysia } from 'elysia'
import { searchJson } from './modules/searchJson'

export const app = new Elysia().use(searchJson)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
