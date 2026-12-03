import { Elysia } from 'elysia'
import { api2 } from './modules/api2'

export const app = new Elysia().use(api2)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
