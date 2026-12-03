import { Elysia } from 'elysia'
import { _10 } from './modules/10'

export const app = new Elysia().use(_10)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
