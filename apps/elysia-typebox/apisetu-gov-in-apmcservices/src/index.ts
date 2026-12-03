import { Elysia } from 'elysia'
import { apmcl } from './modules/apmcl'

export const app = new Elysia().use(apmcl)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
