import { Elysia } from 'elysia'
import { crm } from './modules/crm'

export const app = new Elysia().use(crm)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
