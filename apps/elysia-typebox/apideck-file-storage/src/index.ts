import { Elysia } from 'elysia'
import { fileStorage } from './modules/fileStorage'

export const app = new Elysia().use(fileStorage)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
