import { Elysia } from 'elysia'
import { company } from './modules/company'

export const app = new Elysia().use(company)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
