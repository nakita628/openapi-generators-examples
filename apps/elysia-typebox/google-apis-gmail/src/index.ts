import { Elysia } from 'elysia'
import { gmail } from './modules/gmail'

export const app = new Elysia().use(gmail)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
