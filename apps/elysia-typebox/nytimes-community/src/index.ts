import { Elysia } from 'elysia'
import { userContent } from './modules/userContent'

export const app = new Elysia().use(userContent)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
