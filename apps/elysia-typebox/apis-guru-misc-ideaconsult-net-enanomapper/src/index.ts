import { Elysia } from 'elysia'
import { enm } from './modules/enm'
import { select } from './modules/select'

export const app = new Elysia().use(enm).use(select)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
