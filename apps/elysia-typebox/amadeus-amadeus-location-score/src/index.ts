import { Elysia } from 'elysia'
import { location } from './modules/location'

export const app = new Elysia().use(location)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
