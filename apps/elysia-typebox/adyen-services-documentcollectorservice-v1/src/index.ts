import { Elysia } from 'elysia'
import { crossborderinvoices } from './modules/crossborderinvoices'

export const app = new Elysia().use(crossborderinvoices)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
