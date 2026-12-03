import { Elysia } from 'elysia'
import { _20140605 } from './modules/20140605'

export const app = new Elysia().use(_20140605)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
