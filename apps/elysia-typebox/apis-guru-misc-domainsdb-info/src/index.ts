import { Elysia } from 'elysia'
import { domains } from './modules/domains'
import { info } from './modules/info'

export const app = new Elysia().use(domains).use(info)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
