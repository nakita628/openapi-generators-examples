import { Elysia } from 'elysia'
import { root } from './modules/root'
import { availabilities } from './modules/availabilities'
import { broadcasts } from './modules/broadcasts'
import { groups } from './modules/groups'
import { images } from './modules/images'
import { items } from './modules/items'
import { masterBrands } from './modules/masterBrands'
import { people } from './modules/people'
import { pips } from './modules/pips'
import { programmeDetails } from './modules/programmeDetails'
import { programmes } from './modules/programmes'
import { promotions } from './modules/promotions'
import { schedules } from './modules/schedules'
import { schema } from './modules/schema'
import { services } from './modules/services'
import { v1 } from './modules/v1'
import { versions } from './modules/versions'

export const app = new Elysia()
  .use(root)
  .use(availabilities)
  .use(broadcasts)
  .use(groups)
  .use(images)
  .use(items)
  .use(masterBrands)
  .use(people)
  .use(pips)
  .use(programmeDetails)
  .use(programmes)
  .use(promotions)
  .use(schedules)
  .use(schema)
  .use(services)
  .use(v1)
  .use(versions)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
