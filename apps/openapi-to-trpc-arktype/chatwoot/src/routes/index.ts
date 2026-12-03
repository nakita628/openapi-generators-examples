import { initTRPC } from '@trpc/server'
import { platformRouter } from './platform'
import { publicRouter } from './public'
import { surveyRouter } from './survey'
import { apiRouter } from './api'
import { accountsRouter } from './accounts'

const t = initTRPC.create()

export const appRouter = t.router({
  platform: platformRouter,
  public: publicRouter,
  survey: surveyRouter,
  api: apiRouter,
  accounts: accountsRouter,
})
