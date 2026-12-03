import { Elysia } from 'elysia'
import { shopping } from './modules/shopping'

export const app = new Elysia().use(shopping)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
