import { Elysia } from 'elysia'
import { hooks } from './modules/hooks'

export const app = new Elysia().use(hooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
