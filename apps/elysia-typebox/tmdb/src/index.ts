import { Elysia } from 'elysia'
import { _3 } from './modules/3'

export const app = new Elysia().use(_3)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
