import { Elysia } from 'elysia'
import { root } from './modules/root'
import { fields } from './modules/fields'
import { records } from './modules/records'

export const app = new Elysia().use(root).use(fields).use(records)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
