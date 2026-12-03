import { Elysia } from 'elysia'
import { batch } from './modules/batch'
import { db } from './modules/db'
import { domains } from './modules/domains'

export const app = new Elysia().use(batch).use(db).use(domains)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
