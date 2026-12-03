import { initTRPC } from '@trpc/server'
import { communicationPreferencesRouter } from './communication-preferences'

const t = initTRPC.create()

export const appRouter = t.router({ communicationPreferences: communicationPreferencesRouter })
