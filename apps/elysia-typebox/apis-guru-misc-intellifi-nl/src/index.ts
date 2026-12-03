import { Elysia } from 'elysia'
import { authinfo } from './modules/authinfo'
import { blobs } from './modules/blobs'
import { events } from './modules/events'
import { items } from './modules/items'
import { keys } from './modules/keys'
import { kvpairs } from './modules/kvpairs'
import { locationrules } from './modules/locationrules'
import { locations } from './modules/locations'
import { presences } from './modules/presences'
import { services } from './modules/services'
import { sets } from './modules/sets'
import { spots } from './modules/spots'
import { spotsets } from './modules/spotsets'
import { subscriptions } from './modules/subscriptions'
import { users } from './modules/users'

export const app = new Elysia()
  .use(authinfo)
  .use(blobs)
  .use(events)
  .use(items)
  .use(keys)
  .use(kvpairs)
  .use(locationrules)
  .use(locations)
  .use(presences)
  .use(services)
  .use(sets)
  .use(spots)
  .use(spotsets)
  .use(subscriptions)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
