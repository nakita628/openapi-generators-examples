import { Elysia } from 'elysia'
import { tagmanager } from './modules/tagmanager'

export const app = new Elysia().use(tagmanager)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
