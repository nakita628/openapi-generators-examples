import { Elysia } from 'elysia'
import { v4 } from './modules/v4'

export const app = new Elysia().use(v4)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
