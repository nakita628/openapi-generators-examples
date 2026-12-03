import { Elysia } from 'elysia'
import { sites } from './modules/sites'
import { accounts } from './modules/accounts'
import { api } from './modules/api'
import { purge } from './modules/purge'
import { deploys } from './modules/deploys'
import { builds } from './modules/builds'
import { forms } from './modules/forms'
import { hooks } from './modules/hooks'
import { oauth } from './modules/oauth'
import { deployKeys } from './modules/deployKeys'
import { members } from './modules/members'
import { billing } from './modules/billing'
import { agentRunners } from './modules/agentRunners'
import { submissions } from './modules/submissions'
import { services } from './modules/services'
import { user } from './modules/user'
import { dnsZones } from './modules/dnsZones'
import { aiGateway } from './modules/aiGateway'

export const app = new Elysia()
  .use(sites)
  .use(accounts)
  .use(api)
  .use(purge)
  .use(deploys)
  .use(builds)
  .use(forms)
  .use(hooks)
  .use(oauth)
  .use(deployKeys)
  .use(members)
  .use(billing)
  .use(agentRunners)
  .use(submissions)
  .use(services)
  .use(user)
  .use(dnsZones)
  .use(aiGateway)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
