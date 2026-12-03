import { Elysia } from 'elysia'
import { instance } from './modules/instance'
import { defaultVocabulary } from './modules/defaultVocabulary'
import { phoneNumber } from './modules/phoneNumber'
import { queues } from './modules/queues'
import { routingProfiles } from './modules/routingProfiles'
import { agentStatus } from './modules/agentStatus'
import { contactFlows } from './modules/contactFlows'
import { contactFlowModules } from './modules/contactFlowModules'
import { hoursOfOperations } from './modules/hoursOfOperations'
import { contact } from './modules/contact'
import { quickConnects } from './modules/quickConnects'
import { rules } from './modules/rules'
import { securityProfiles } from './modules/securityProfiles'
import { trafficDistributionGroup } from './modules/trafficDistributionGroup'
import { users } from './modules/users'
import { userHierarchyGroups } from './modules/userHierarchyGroups'
import { vocabulary } from './modules/vocabulary'
import { vocabularyRemove } from './modules/vocabularyRemove'
import { contacts } from './modules/contacts'
import { userHierarchyStructure } from './modules/userHierarchyStructure'
import { metrics } from './modules/metrics'
import { user } from './modules/user'
import { trafficDistribution } from './modules/trafficDistribution'
import { contactFlowModulesSummary } from './modules/contactFlowModulesSummary'
import { contactFlowsSummary } from './modules/contactFlowsSummary'
import { defaultVocabularySummary } from './modules/defaultVocabularySummary'
import { hoursOfOperationsSummary } from './modules/hoursOfOperationsSummary'
import { phoneNumbersSummary } from './modules/phoneNumbersSummary'
import { promptsSummary } from './modules/promptsSummary'
import { queuesSummary } from './modules/queuesSummary'
import { routingProfilesSummary } from './modules/routingProfilesSummary'
import { securityProfilesPermissions } from './modules/securityProfilesPermissions'
import { securityProfilesSummary } from './modules/securityProfilesSummary'
import { tags } from './modules/tags'
import { trafficDistributionGroups } from './modules/trafficDistributionGroups'
import { userHierarchyGroupsSummary } from './modules/userHierarchyGroupsSummary'
import { usersSummary } from './modules/usersSummary'
import { searchQueues } from './modules/searchQueues'
import { searchRoutingProfiles } from './modules/searchRoutingProfiles'
import { searchSecurityProfiles } from './modules/searchSecurityProfiles'
import { searchUsers } from './modules/searchUsers'
import { vocabularySummary } from './modules/vocabularySummary'

export const app = new Elysia()
  .use(instance)
  .use(defaultVocabulary)
  .use(phoneNumber)
  .use(queues)
  .use(routingProfiles)
  .use(agentStatus)
  .use(contactFlows)
  .use(contactFlowModules)
  .use(hoursOfOperations)
  .use(contact)
  .use(quickConnects)
  .use(rules)
  .use(securityProfiles)
  .use(trafficDistributionGroup)
  .use(users)
  .use(userHierarchyGroups)
  .use(vocabulary)
  .use(vocabularyRemove)
  .use(contacts)
  .use(userHierarchyStructure)
  .use(metrics)
  .use(user)
  .use(trafficDistribution)
  .use(contactFlowModulesSummary)
  .use(contactFlowsSummary)
  .use(defaultVocabularySummary)
  .use(hoursOfOperationsSummary)
  .use(phoneNumbersSummary)
  .use(promptsSummary)
  .use(queuesSummary)
  .use(routingProfilesSummary)
  .use(securityProfilesPermissions)
  .use(securityProfilesSummary)
  .use(tags)
  .use(trafficDistributionGroups)
  .use(userHierarchyGroupsSummary)
  .use(usersSummary)
  .use(searchQueues)
  .use(searchRoutingProfiles)
  .use(searchSecurityProfiles)
  .use(searchUsers)
  .use(vocabularySummary)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
