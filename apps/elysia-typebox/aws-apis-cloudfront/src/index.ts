import { Elysia } from 'elysia'
import { _20200531 } from './modules/20200531'

export const app = new Elysia().use(_20200531)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
