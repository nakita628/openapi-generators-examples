import { Elysia } from 'elysia'
import { api } from './modules/api'
import { health } from './modules/health'
import { lines } from './modules/lines'
import { newModule } from './modules/new'

export const app = new Elysia().use(api).use(health).use(lines).use(newModule)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
