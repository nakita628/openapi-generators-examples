import { Elysia } from 'elysia'
import { _20150101 } from './modules/20150101'

export const app = new Elysia().use(_20150101)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
