import { Elysia } from 'elysia'
import { _20200801 } from './modules/20200801'

export const app = new Elysia().use(_20200801)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
