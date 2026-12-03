import { Elysia } from 'elysia'
import { chargers } from './modules/chargers'
import { chargingLocations } from './modules/chargingLocations'
import { health } from './modules/health'
import { me } from './modules/me'
import { statistics } from './modules/statistics'
import { users } from './modules/users'
import { vehicles } from './modules/vehicles'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(chargers)
  .use(chargingLocations)
  .use(health)
  .use(me)
  .use(statistics)
  .use(users)
  .use(vehicles)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
