import { Elysia } from 'elysia'
import { companies } from './modules/companies'
import { me } from './modules/me'
import { merchants } from './modules/merchants'
import { stores } from './modules/stores'
import { terminals } from './modules/terminals'

export const app = new Elysia().use(companies).use(me).use(merchants).use(stores).use(terminals)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
