import { Elysia } from 'elysia'
import { callback } from './modules/callback'

export const app = new Elysia().use(callback)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
