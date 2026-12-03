import { initTRPC } from '@trpc/server'
import { aboutRouter } from './about'
import { authRouter } from './auth'
import { connectionsRouter } from './connections'
import { dataRetentionSettingsRouter } from './data-retention-settings'
import { documentsRouter } from './documents'
import { formatsRouter } from './formats'
import { inboxesRouter } from './inboxes'
import { integrationsRouter } from './integrations'
import { predictorSettingsRouter } from './predictor-settings'
import { projectsRouter } from './projects'
import { reportsRouter } from './reports'
import { rolesRouter } from './roles'
import { ruleConfigRouter } from './rule-config'
import { samplingSettingsRouter } from './sampling-settings'
import { settingsRouter } from './settings'
import { ssoRouter } from './sso'
import { statsRouter } from './stats'
import { styleRouter } from './style'
import { tenantRouter } from './tenant'
import { thresholdSettingsRouter } from './threshold-settings'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  about: aboutRouter,
  auth: authRouter,
  connections: connectionsRouter,
  dataRetentionSettings: dataRetentionSettingsRouter,
  documents: documentsRouter,
  formats: formatsRouter,
  inboxes: inboxesRouter,
  integrations: integrationsRouter,
  predictorSettings: predictorSettingsRouter,
  projects: projectsRouter,
  reports: reportsRouter,
  roles: rolesRouter,
  ruleConfig: ruleConfigRouter,
  samplingSettings: samplingSettingsRouter,
  settings: settingsRouter,
  sso: ssoRouter,
  stats: statsRouter,
  style: styleRouter,
  tenant: tenantRouter,
  thresholdSettings: thresholdSettingsRouter,
  users: usersRouter,
})
