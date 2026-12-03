import { Elysia } from 'elysia'
import { changeTags } from './modules/changeTags'
import { tags } from './modules/tags'
import { abilities } from './modules/abilities'
import { addons } from './modules/addons'
import { alertGroupingSettings } from './modules/alertGroupingSettings'
import { analytics } from './modules/analytics'
import { audit } from './modules/audit'
import { automationActions } from './modules/automationActions'
import { businessServices } from './modules/businessServices'
import { changeEvents } from './modules/changeEvents'
import { enrichment } from './modules/enrichment'
import { escalationPolicies } from './modules/escalationPolicies'
import { eventOrchestrations } from './modules/eventOrchestrations'
import { extensionSchemas } from './modules/extensionSchemas'
import { extensions } from './modules/extensions'
import { incidentWorkflows } from './modules/incidentWorkflows'
import { incidents } from './modules/incidents'
import { ipAllowLists } from './modules/ipAllowLists'
import { licenseAllocations } from './modules/licenseAllocations'
import { licenses } from './modules/licenses'
import { logEntries } from './modules/logEntries'
import { maintenanceWindows } from './modules/maintenanceWindows'
import { notifications } from './modules/notifications'
import { oauthDelegations } from './modules/oauthDelegations'
import { oncalls } from './modules/oncalls'
import { pausedIncidentReports } from './modules/pausedIncidentReports'
import { priorities } from './modules/priorities'
import { rulesets } from './modules/rulesets'
import { schedules } from './modules/schedules'
import { serviceDependencies } from './modules/serviceDependencies'
import { services } from './modules/services'
import { sessionConfigurations } from './modules/sessionConfigurations'
import { standards } from './modules/standards'
import { statusDashboards } from './modules/statusDashboards'
import { statusPages } from './modules/statusPages'
import { sreAgent } from './modules/sreAgent'
import { teams } from './modules/teams'
import { templates } from './modules/templates'
import { users } from './modules/users'
import { vendors } from './modules/vendors'
import { v3 } from './modules/v3'
import { webhookSubscriptions } from './modules/webhookSubscriptions'
import { workflows } from './modules/workflows'
import { recommendations } from './modules/recommendations'

export const app = new Elysia()
  .use(changeTags)
  .use(tags)
  .use(abilities)
  .use(addons)
  .use(alertGroupingSettings)
  .use(analytics)
  .use(audit)
  .use(automationActions)
  .use(businessServices)
  .use(changeEvents)
  .use(enrichment)
  .use(escalationPolicies)
  .use(eventOrchestrations)
  .use(extensionSchemas)
  .use(extensions)
  .use(incidentWorkflows)
  .use(incidents)
  .use(ipAllowLists)
  .use(licenseAllocations)
  .use(licenses)
  .use(logEntries)
  .use(maintenanceWindows)
  .use(notifications)
  .use(oauthDelegations)
  .use(oncalls)
  .use(pausedIncidentReports)
  .use(priorities)
  .use(rulesets)
  .use(schedules)
  .use(serviceDependencies)
  .use(services)
  .use(sessionConfigurations)
  .use(standards)
  .use(statusDashboards)
  .use(statusPages)
  .use(sreAgent)
  .use(teams)
  .use(templates)
  .use(users)
  .use(vendors)
  .use(v3)
  .use(webhookSubscriptions)
  .use(workflows)
  .use(recommendations)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
