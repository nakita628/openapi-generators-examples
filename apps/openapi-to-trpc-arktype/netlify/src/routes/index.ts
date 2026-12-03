import { initTRPC } from '@trpc/server'
import { sitesRouter } from './sites'
import { accountsRouter } from './accounts'
import { apiRouter } from './api'
import { purgeRouter } from './purge'
import { deploysRouter } from './deploys'
import { buildsRouter } from './builds'
import { rootRouter } from './root'
import { formsRouter } from './forms'
import { hooksRouter } from './hooks'
import { oauthRouter } from './oauth'
import { deployKeysRouter } from './deploy-keys'
import { billingRouter } from './billing'
import { agentRunnersRouter } from './agent-runners'
import { submissionsRouter } from './submissions'
import { servicesRouter } from './services'
import { userRouter } from './user'
import { dnsZonesRouter } from './dns-zones'
import { aiGatewayRouter } from './ai-gateway'

const t = initTRPC.create()

export const appRouter = t.router({
  sites: sitesRouter,
  accounts: accountsRouter,
  api: apiRouter,
  purge: purgeRouter,
  deploys: deploysRouter,
  builds: buildsRouter,
  root: rootRouter,
  forms: formsRouter,
  hooks: hooksRouter,
  oauth: oauthRouter,
  deployKeys: deployKeysRouter,
  billing: billingRouter,
  agentRunners: agentRunnersRouter,
  submissions: submissionsRouter,
  services: servicesRouter,
  user: userRouter,
  dnsZones: dnsZonesRouter,
  aiGateway: aiGatewayRouter,
})
