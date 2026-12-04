import { Elysia } from 'elysia'
import { healthz } from './modules/healthz'
import { shares } from './modules/shares'
import { token } from './modules/token'
import { logout } from './modules/logout'
import { user } from './modules/user'
import { version } from './modules/version'
import { admin } from './modules/admin'
import { connections } from './modules/connections'
import { iplists } from './modules/iplists'
import { defender } from './modules/defender'
import { retention } from './modules/retention'
import { quotas } from './modules/quotas'
import { folders } from './modules/folders'
import { groups } from './modules/groups'
import { roles } from './modules/roles'
import { eventactions } from './modules/eventactions'
import { eventrules } from './modules/eventrules'
import { events } from './modules/events'
import { apikeys } from './modules/apikeys'
import { admins } from './modules/admins'
import { users } from './modules/users'
import { status } from './modules/status'
import { dumpdata } from './modules/dumpdata'
import { loaddata } from './modules/loaddata'

export const app = new Elysia()
  .use(healthz)
  .use(shares)
  .use(token)
  .use(logout)
  .use(user)
  .use(version)
  .use(admin)
  .use(connections)
  .use(iplists)
  .use(defender)
  .use(retention)
  .use(quotas)
  .use(folders)
  .use(groups)
  .use(roles)
  .use(eventactions)
  .use(eventrules)
  .use(events)
  .use(apikeys)
  .use(admins)
  .use(users)
  .use(status)
  .use(dumpdata)
  .use(loaddata)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
