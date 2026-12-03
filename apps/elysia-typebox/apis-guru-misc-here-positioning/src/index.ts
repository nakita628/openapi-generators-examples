import { Elysia } from 'elysia'
import { health } from './modules/health'
import { locate } from './modules/locate'
import { version } from './modules/version'

export const app = new Elysia().use(health).use(locate).use(version)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
