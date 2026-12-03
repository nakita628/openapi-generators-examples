import { Elysia } from 'elysia'
import { issueTriggers } from './modules/issueTriggers'
import { attempts } from './modules/attempts'
import { bookmarks } from './modules/bookmarks'
import { destinations } from './modules/destinations'
import { bulk } from './modules/bulk'
import { events } from './modules/events'
import { integrations } from './modules/integrations'
import { issues } from './modules/issues'
import { requests } from './modules/requests'
import { sources } from './modules/sources'
import { notifications } from './modules/notifications'
import { teams } from './modules/teams'
import { transformations } from './modules/transformations'
import { connections } from './modules/connections'

export const app = new Elysia()
  .use(issueTriggers)
  .use(attempts)
  .use(bookmarks)
  .use(destinations)
  .use(bulk)
  .use(events)
  .use(integrations)
  .use(issues)
  .use(requests)
  .use(sources)
  .use(notifications)
  .use(teams)
  .use(transformations)
  .use(connections)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
