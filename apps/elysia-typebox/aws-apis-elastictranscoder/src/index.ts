import { Elysia } from 'elysia'
import { _20120925 } from './modules/20120925'

export const app = new Elysia().use(_20120925)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
