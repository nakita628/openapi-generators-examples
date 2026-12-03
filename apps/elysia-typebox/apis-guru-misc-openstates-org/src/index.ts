import { Elysia } from 'elysia'
import { bills } from './modules/bills'
import { committees } from './modules/committees'
import { events } from './modules/events'
import { jurisdictions } from './modules/jurisdictions'
import { metrics } from './modules/metrics'
import { people } from './modules/people'
import { peopleGeo } from './modules/peopleGeo'

export const app = new Elysia()
  .use(bills)
  .use(committees)
  .use(events)
  .use(jurisdictions)
  .use(metrics)
  .use(people)
  .use(peopleGeo)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
