import { Elysia } from 'elysia'
import { root } from './modules/root'
import { id } from './modules/id'

export const app = new Elysia().use(root).use(id)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
