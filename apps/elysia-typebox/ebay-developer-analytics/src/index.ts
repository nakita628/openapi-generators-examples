import { Elysia } from 'elysia'
import { rateLimit } from './modules/rateLimit'
import { userRateLimit } from './modules/userRateLimit'

export const app = new Elysia().use(rateLimit).use(userRateLimit)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
