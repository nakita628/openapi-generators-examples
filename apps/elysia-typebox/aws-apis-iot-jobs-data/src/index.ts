import { Elysia } from 'elysia'
import { things } from './modules/things'

export const app = new Elysia().use(things)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
