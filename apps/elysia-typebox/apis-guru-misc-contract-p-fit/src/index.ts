import { Elysia } from 'elysia'
import { about } from './modules/about'
import { auth } from './modules/auth'
import { connections } from './modules/connections'
import { dataRetentionSettings } from './modules/dataRetentionSettings'
import { documents } from './modules/documents'
import { formats } from './modules/formats'
import { inboxes } from './modules/inboxes'
import { integrations } from './modules/integrations'
import { predictorSettings } from './modules/predictorSettings'
import { projects } from './modules/projects'
import { reports } from './modules/reports'
import { roles } from './modules/roles'
import { ruleConfig } from './modules/ruleConfig'
import { samplingSettings } from './modules/samplingSettings'
import { settings } from './modules/settings'
import { sso } from './modules/sso'
import { stats } from './modules/stats'
import { style } from './modules/style'
import { tenant } from './modules/tenant'
import { thresholdSettings } from './modules/thresholdSettings'
import { users } from './modules/users'

export const app = new Elysia()
  .use(about)
  .use(auth)
  .use(connections)
  .use(dataRetentionSettings)
  .use(documents)
  .use(formats)
  .use(inboxes)
  .use(integrations)
  .use(predictorSettings)
  .use(projects)
  .use(reports)
  .use(roles)
  .use(ruleConfig)
  .use(samplingSettings)
  .use(settings)
  .use(sso)
  .use(stats)
  .use(style)
  .use(tenant)
  .use(thresholdSettings)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
