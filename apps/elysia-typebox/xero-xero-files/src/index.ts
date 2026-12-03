import { Elysia } from 'elysia'
import { files } from './modules/files'
import { associations } from './modules/associations'
import { folders } from './modules/folders'
import { inbox } from './modules/inbox'

export const app = new Elysia().use(files).use(associations).use(folders).use(inbox)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
