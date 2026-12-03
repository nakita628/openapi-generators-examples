import { Elysia } from 'elysia'
import { district } from './modules/district'
import { districts } from './modules/districts'
import { event } from './modules/event'
import { events } from './modules/events'
import { match } from './modules/match'
import { status } from './modules/status'
import { team } from './modules/team'
import { teams } from './modules/teams'

export const app = new Elysia()
  .use(district)
  .use(districts)
  .use(event)
  .use(events)
  .use(match)
  .use(status)
  .use(team)
  .use(teams)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
