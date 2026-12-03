import { Elysia } from 'elysia'
import { mrcer } from './modules/mrcer'

export const app = new Elysia().use(mrcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
