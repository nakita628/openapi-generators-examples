import { Elysia } from 'elysia'
import { city } from './modules/city'

export const app = new Elysia().use(city)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
