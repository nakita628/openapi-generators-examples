import { Elysia } from 'elysia'
import { forecast } from './modules/forecast'
import { protection } from './modules/protection'
import { uv } from './modules/uv'

export const app = new Elysia().use(forecast).use(protection).use(uv)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
