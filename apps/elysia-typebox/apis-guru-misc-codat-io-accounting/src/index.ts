import { Elysia } from 'elysia'
import { companies } from './modules/companies'

export const app = new Elysia().use(companies)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
