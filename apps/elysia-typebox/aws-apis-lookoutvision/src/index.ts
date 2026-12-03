import { Elysia } from 'elysia'
import { _20201120 } from './modules/20201120'

export const app = new Elysia().use(_20201120)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
