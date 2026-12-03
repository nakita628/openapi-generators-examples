import { Elysia } from 'elysia'
import { path } from './modules/path'
import { uploads } from './modules/uploads'

export const app = new Elysia().use(path).use(uploads)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
