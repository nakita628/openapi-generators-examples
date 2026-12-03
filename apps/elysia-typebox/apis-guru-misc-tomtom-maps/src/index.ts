import { Elysia } from 'elysia'
import { map } from './modules/map'

export const app = new Elysia().use(map)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
