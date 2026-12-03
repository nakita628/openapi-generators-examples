import { Elysia } from 'elysia'
import { _20130101 } from './modules/20130101'

export const app = new Elysia().use(_20130101)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
