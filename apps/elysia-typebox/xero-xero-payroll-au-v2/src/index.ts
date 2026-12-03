import { Elysia } from 'elysia'
import { timesheets } from './modules/timesheets'

export const app = new Elysia().use(timesheets)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
