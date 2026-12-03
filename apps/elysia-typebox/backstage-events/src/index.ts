import { Elysia } from 'elysia'
import { bus } from './modules/bus'

export const app = new Elysia().use(bus)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
