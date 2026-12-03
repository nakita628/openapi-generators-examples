import { Elysia } from 'elysia'
import { version } from './modules/version'
import { clientIp } from './modules/clientIp'
import { health } from './modules/health'
import { uptodate } from './modules/uptodate'
import { eeLicense } from './modules/eeLicense'
import { docs } from './modules/docs'
import { openapiYaml } from './modules/openapiYaml'
import { w } from './modules/w'
import { auth } from './modules/auth'
import { users } from './modules/users'
import { githubApp } from './modules/githubApp'
import { workspaces } from './modules/workspaces'
import { settings } from './modules/settings'
import { settingsU } from './modules/settingsU'
import { saml } from './modules/saml'
import { minKeepAliveVersion } from './modules/minKeepAliveVersion'
import { wellKnown } from './modules/wellKnown'
import { tokens } from './modules/tokens'
import { oidc } from './modules/oidc'
import { oauth } from './modules/oauth'
import { teams } from './modules/teams'
import { integrations } from './modules/integrations'
import { flows } from './modules/flows'
import { apps } from './modules/apps'
import { appsU } from './modules/appsU'
import { scripts } from './modules/scripts'
import { embeddings } from './modules/embeddings'
import { workers } from './modules/workers'
import { scriptsU } from './modules/scriptsU'
import { jobs } from './modules/jobs'
import { schedules } from './modules/schedules'
import { nativeTriggers } from './modules/nativeTriggers'
import { groups } from './modules/groups'
import { configs } from './modules/configs'
import { agentWorkers } from './modules/agentWorkers'
import { serviceLogs } from './modules/serviceLogs'
import { concurrencyGroups } from './modules/concurrencyGroups'
import { srch } from './modules/srch'
import { indexer } from './modules/indexer'
import { mcp } from './modules/mcp'

export const app = new Elysia()
  .use(version)
  .use(clientIp)
  .use(health)
  .use(uptodate)
  .use(eeLicense)
  .use(docs)
  .use(openapiYaml)
  .use(w)
  .use(auth)
  .use(users)
  .use(githubApp)
  .use(workspaces)
  .use(settings)
  .use(settingsU)
  .use(saml)
  .use(minKeepAliveVersion)
  .use(wellKnown)
  .use(tokens)
  .use(oidc)
  .use(oauth)
  .use(teams)
  .use(integrations)
  .use(flows)
  .use(apps)
  .use(appsU)
  .use(scripts)
  .use(embeddings)
  .use(workers)
  .use(scriptsU)
  .use(jobs)
  .use(schedules)
  .use(nativeTriggers)
  .use(groups)
  .use(configs)
  .use(agentWorkers)
  .use(serviceLogs)
  .use(concurrencyGroups)
  .use(srch)
  .use(indexer)
  .use(mcp)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
