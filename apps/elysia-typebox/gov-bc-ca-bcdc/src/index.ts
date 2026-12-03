import { Elysia } from 'elysia'
import { action } from './modules/action'

export const app = new Elysia().use(action)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
