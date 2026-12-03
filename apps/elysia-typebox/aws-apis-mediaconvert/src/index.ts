import { Elysia } from 'elysia'
import { _20170829 } from './modules/20170829'

export const app = new Elysia().use(_20170829)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
