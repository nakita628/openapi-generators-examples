import { Elysia } from 'elysia'
import { opinions } from './modules/opinions'

export const app = new Elysia().use(opinions)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
