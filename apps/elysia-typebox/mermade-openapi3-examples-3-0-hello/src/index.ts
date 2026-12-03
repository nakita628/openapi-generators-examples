import { Elysia } from 'elysia'
import { hello } from './modules/hello'

export const app = new Elysia().use(hello)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
