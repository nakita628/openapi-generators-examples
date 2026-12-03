import { Elysia } from 'elysia'
import { rates } from './modules/rates'

export const app = new Elysia().use(rates)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
