import { Elysia } from 'elysia'
import { routing } from './modules/routing'

export const app = new Elysia().use(routing)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
