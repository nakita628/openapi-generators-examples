import { Elysia } from 'elysia'
import { api } from './modules/api'
import { health } from './modules/health'
import { internal } from './modules/internal'
import { tunnelauth } from './modules/tunnelauth'
import { warmup } from './modules/warmup'

export const app = new Elysia().use(api).use(health).use(internal).use(tunnelauth).use(warmup)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
