import { initTRPC } from '@trpc/server'
import { directoriesRouter } from './directories'
import { distributionsRouter } from './distributions'
import { eventsubscriptionsRouter } from './eventsubscriptions'
import { surveyDefinitionsRouter } from './survey-definitions'

const t = initTRPC.create()

export const appRouter = t.router({
  directories: directoriesRouter,
  distributions: distributionsRouter,
  eventsubscriptions: eventsubscriptionsRouter,
  surveyDefinitions: surveyDefinitionsRouter,
})
