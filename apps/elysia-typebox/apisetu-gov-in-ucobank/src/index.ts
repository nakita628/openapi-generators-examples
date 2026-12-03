import { Elysia } from 'elysia'
import { tdcer } from './modules/tdcer'

export const app = new Elysia().use(tdcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
