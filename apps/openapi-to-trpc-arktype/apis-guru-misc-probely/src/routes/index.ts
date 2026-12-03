import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { authRouter } from './auth'
import { billingRouter } from './billing'
import { checkRouter } from './check'
import { enterpriseRouter } from './enterprise'
import { eventsRouter } from './events'
import { frameworksRouter } from './frameworks'
import { integrationsRouter } from './integrations'
import { keysRouter } from './keys'
import { labelsRouter } from './labels'
import { plansRouter } from './plans'
import { profileRouter } from './profile'
import { resetRouter } from './reset'
import { setpasswordRouter } from './setpassword'
import { targetActionsRouter } from './target-actions'
import { targetsRouter } from './targets'
import { usersRouter } from './users'
import { vulnerabilityDefinitionsRouter } from './vulnerability-definitions'
import { webhooksRouter } from './webhooks'

const t = initTRPC.create()

export const appRouter = t.router({
  account: accountRouter,
  auth: authRouter,
  billing: billingRouter,
  check: checkRouter,
  enterprise: enterpriseRouter,
  events: eventsRouter,
  frameworks: frameworksRouter,
  integrations: integrationsRouter,
  keys: keysRouter,
  labels: labelsRouter,
  plans: plansRouter,
  profile: profileRouter,
  reset: resetRouter,
  setpassword: setpasswordRouter,
  targetActions: targetActionsRouter,
  targets: targetsRouter,
  users: usersRouter,
  vulnerabilityDefinitions: vulnerabilityDefinitionsRouter,
  webhooks: webhooksRouter,
})
