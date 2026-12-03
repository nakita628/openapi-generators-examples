import { Elysia } from 'elysia'
import { pos } from './modules/pos'

export const app = new Elysia().use(pos)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
