import { Elysia } from 'elysia'
import { client } from './modules/client'
import { domain } from './modules/domain'
import { fleet } from './modules/fleet'
import { team } from './modules/team'
import { tenant } from './modules/tenant'
import { user } from './modules/user'

export const app = new Elysia().use(client).use(domain).use(fleet).use(team).use(tenant).use(user)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
