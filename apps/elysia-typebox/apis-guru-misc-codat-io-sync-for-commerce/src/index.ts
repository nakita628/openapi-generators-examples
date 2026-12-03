import { Elysia } from 'elysia'
import { clients } from './modules/clients'
import { companies } from './modules/companies'
import { config } from './modules/config'
import { meta } from './modules/meta'
import { sync } from './modules/sync'

export const app = new Elysia().use(clients).use(companies).use(config).use(meta).use(sync)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
