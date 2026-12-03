import { Elysia } from 'elysia'
import { employees } from './modules/employees'

export const app = new Elysia().use(employees)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
