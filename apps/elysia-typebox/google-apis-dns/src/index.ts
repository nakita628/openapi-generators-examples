import { Elysia } from 'elysia'
import { dns } from './modules/dns'

export const app = new Elysia().use(dns)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
