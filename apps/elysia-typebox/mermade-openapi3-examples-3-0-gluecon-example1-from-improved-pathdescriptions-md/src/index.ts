import { Elysia } from 'elysia'
import { speakers } from './modules/speakers'

export const app = new Elysia().use(speakers)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
