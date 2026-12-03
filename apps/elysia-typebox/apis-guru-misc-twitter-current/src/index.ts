import { Elysia } from 'elysia'
import { _2 } from './modules/2'

export const app = new Elysia().use(_2)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
