import { Elysia } from 'elysia'
import { otcer } from './modules/otcer'

export const app = new Elysia().use(otcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
