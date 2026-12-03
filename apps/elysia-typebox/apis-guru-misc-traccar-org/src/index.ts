import { Elysia } from 'elysia'
import { attributes } from './modules/attributes'
import { calendars } from './modules/calendars'
import { commands } from './modules/commands'
import { devices } from './modules/devices'
import { drivers } from './modules/drivers'
import { events } from './modules/events'
import { geofences } from './modules/geofences'
import { groups } from './modules/groups'
import { maintenance } from './modules/maintenance'
import { notifications } from './modules/notifications'
import { permissions } from './modules/permissions'
import { positions } from './modules/positions'
import { reports } from './modules/reports'
import { server } from './modules/server'
import { session } from './modules/session'
import { statistics } from './modules/statistics'
import { users } from './modules/users'

export const app = new Elysia()
  .use(attributes)
  .use(calendars)
  .use(commands)
  .use(devices)
  .use(drivers)
  .use(events)
  .use(geofences)
  .use(groups)
  .use(maintenance)
  .use(notifications)
  .use(permissions)
  .use(positions)
  .use(reports)
  .use(server)
  .use(session)
  .use(statistics)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
