import { Elysia } from 'elysia'
import { _20 } from './modules/20'

export const app = new Elysia().use(_20)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
