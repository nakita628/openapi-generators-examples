import { initTRPC } from '@trpc/server'
import { issueTriggersRouter } from './issue-triggers'
import { attemptsRouter } from './attempts'
import { bookmarksRouter } from './bookmarks'
import { destinationsRouter } from './destinations'
import { bulkRouter } from './bulk'
import { eventsRouter } from './events'
import { integrationsRouter } from './integrations'
import { issuesRouter } from './issues'
import { requestsRouter } from './requests'
import { sourcesRouter } from './sources'
import { notificationsRouter } from './notifications'
import { teamsRouter } from './teams'
import { transformationsRouter } from './transformations'
import { connectionsRouter } from './connections'

const t = initTRPC.create()

export const appRouter = t.router({
  issueTriggers: issueTriggersRouter,
  attempts: attemptsRouter,
  bookmarks: bookmarksRouter,
  destinations: destinationsRouter,
  bulk: bulkRouter,
  events: eventsRouter,
  integrations: integrationsRouter,
  issues: issuesRouter,
  requests: requestsRouter,
  sources: sourcesRouter,
  notifications: notificationsRouter,
  teams: teamsRouter,
  transformations: transformationsRouter,
  connections: connectionsRouter,
})
