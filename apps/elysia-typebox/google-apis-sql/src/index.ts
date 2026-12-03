import { Elysia } from 'elysia'
import { sql } from './modules/sql'

export const app = new Elysia().use(sql)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
