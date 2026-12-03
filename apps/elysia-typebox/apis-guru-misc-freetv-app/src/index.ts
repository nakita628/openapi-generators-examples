import { Elysia } from 'elysia'
import { services } from './modules/services'

export const app = new Elysia().use(services)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
