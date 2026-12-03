import { Elysia } from 'elysia'
import { endpoints } from './modules/endpoints'

export const app = new Elysia().use(endpoints)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
