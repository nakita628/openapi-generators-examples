import { Elysia } from 'elysia'
import { crmObjectSchemas } from './modules/crmObjectSchemas'

export const app = new Elysia().use(crmObjectSchemas)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
