import { Elysia } from 'elysia'
import { badge } from './modules/badge'
import { convert } from './modules/convert'
import { status } from './modules/status'
import { validate } from './modules/validate'

export const app = new Elysia().use(badge).use(convert).use(status).use(validate)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
