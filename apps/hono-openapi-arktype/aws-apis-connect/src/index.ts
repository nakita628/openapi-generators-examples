import { Hono } from 'hono'
import {
  agentStatusHandler,
  contactHandler,
  contactFlowModulesHandler,
  contactFlowModulesSummaryHandler,
  contactFlowsHandler,
  contactFlowsSummaryHandler,
  contactsHandler,
  defaultVocabularyHandler,
  defaultVocabularySummaryHandler,
  hoursOfOperationsHandler,
  hoursOfOperationsSummaryHandler,
  instanceHandler,
  metricsHandler,
  phoneNumberHandler,
  phoneNumbersSummaryHandler,
  promptsSummaryHandler,
  queuesHandler,
  queuesSummaryHandler,
  quickConnectsHandler,
  routingProfilesHandler,
  routingProfilesSummaryHandler,
  rulesHandler,
  searchQueuesHandler,
  searchRoutingProfilesHandler,
  searchSecurityProfilesHandler,
  searchUsersHandler,
  securityProfilesHandler,
  securityProfilesPermissionsHandler,
  securityProfilesSummaryHandler,
  tagsHandler,
  trafficDistributionHandler,
  trafficDistributionGroupHandler,
  trafficDistributionGroupsHandler,
  userHandler,
  userHierarchyGroupsHandler,
  userHierarchyGroupsSummaryHandler,
  userHierarchyStructureHandler,
  usersHandler,
  usersSummaryHandler,
  vocabularyHandler,
  vocabularyRemoveHandler,
  vocabularySummaryHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', agentStatusHandler)
  .route('/', contactHandler)
  .route('/', contactFlowModulesHandler)
  .route('/', contactFlowModulesSummaryHandler)
  .route('/', contactFlowsHandler)
  .route('/', contactFlowsSummaryHandler)
  .route('/', contactsHandler)
  .route('/', defaultVocabularyHandler)
  .route('/', defaultVocabularySummaryHandler)
  .route('/', hoursOfOperationsHandler)
  .route('/', hoursOfOperationsSummaryHandler)
  .route('/', instanceHandler)
  .route('/', metricsHandler)
  .route('/', phoneNumberHandler)
  .route('/', phoneNumbersSummaryHandler)
  .route('/', promptsSummaryHandler)
  .route('/', queuesHandler)
  .route('/', queuesSummaryHandler)
  .route('/', quickConnectsHandler)
  .route('/', routingProfilesHandler)
  .route('/', routingProfilesSummaryHandler)
  .route('/', rulesHandler)
  .route('/', searchQueuesHandler)
  .route('/', searchRoutingProfilesHandler)
  .route('/', searchSecurityProfilesHandler)
  .route('/', searchUsersHandler)
  .route('/', securityProfilesHandler)
  .route('/', securityProfilesPermissionsHandler)
  .route('/', securityProfilesSummaryHandler)
  .route('/', tagsHandler)
  .route('/', trafficDistributionHandler)
  .route('/', trafficDistributionGroupHandler)
  .route('/', trafficDistributionGroupsHandler)
  .route('/', userHandler)
  .route('/', userHierarchyGroupsHandler)
  .route('/', userHierarchyGroupsSummaryHandler)
  .route('/', userHierarchyStructureHandler)
  .route('/', usersHandler)
  .route('/', usersSummaryHandler)
  .route('/', vocabularyHandler)
  .route('/', vocabularyRemoveHandler)
  .route('/', vocabularySummaryHandler)

export default app
