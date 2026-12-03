import { Elysia } from 'elysia'
import { aliases } from './modules/aliases'
import { associations } from './modules/associations'
import { bulkjobs } from './modules/bulkjobs'
import { c2c } from './modules/c2c'
import { deviceAssociations } from './modules/deviceAssociations'
import { events } from './modules/events'
import { geofenceAssociations } from './modules/geofenceAssociations'
import { geofences } from './modules/geofences'
import { labels } from './modules/labels'
import { largedata } from './modules/largedata'
import { locations } from './modules/locations'
import { metadata } from './modules/metadata'
import { notifications } from './modules/notifications'
import { registry } from './modules/registry'
import { reports } from './modules/reports'
import { rules } from './modules/rules'
import { sensors } from './modules/sensors'
import { shadows } from './modules/shadows'
import { shipmentReports } from './modules/shipmentReports'
import { shipments } from './modules/shipments'
import { traces } from './modules/traces'
import { transitions } from './modules/transitions'
import { users } from './modules/users'
import { v2 } from './modules/v2'
import { v3 } from './modules/v3'

export const app = new Elysia()
  .use(aliases)
  .use(associations)
  .use(bulkjobs)
  .use(c2c)
  .use(deviceAssociations)
  .use(events)
  .use(geofenceAssociations)
  .use(geofences)
  .use(labels)
  .use(largedata)
  .use(locations)
  .use(metadata)
  .use(notifications)
  .use(registry)
  .use(reports)
  .use(rules)
  .use(sensors)
  .use(shadows)
  .use(shipmentReports)
  .use(shipments)
  .use(traces)
  .use(transitions)
  .use(users)
  .use(v2)
  .use(v3)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
