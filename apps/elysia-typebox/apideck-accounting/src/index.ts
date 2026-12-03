import { Elysia } from 'elysia'
import { accounting } from './modules/accounting'

export const app = new Elysia().use(accounting)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
