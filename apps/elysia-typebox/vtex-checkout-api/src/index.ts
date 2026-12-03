import { Elysia } from 'elysia'
import { api } from './modules/api'
import { checkout } from './modules/checkout'

export const app = new Elysia().use(api).use(checkout)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
