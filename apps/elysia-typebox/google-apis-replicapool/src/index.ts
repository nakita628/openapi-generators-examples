import { Elysia } from 'elysia'
import { zones } from './modules/zones'

export const app = new Elysia().use(zones)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
