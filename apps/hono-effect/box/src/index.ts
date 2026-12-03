import { Hono } from 'hono'
import {
  aiHandler,
  aiAgentDefaultHandler,
  aiAgentsHandler,
  authorizeHandler,
  collaborationWhitelistEntriesHandler,
  collaborationWhitelistExemptTargetsHandler,
  collaborationsHandler,
  collectionsHandler,
  commentsHandler,
  devicePinnersHandler,
  enterprisesHandler,
  eventsHandler,
  fileRequestsHandler,
  fileVersionLegalHoldsHandler,
  fileVersionRetentionsHandler,
  filesHandler,
  folderLocksHandler,
  foldersHandler,
  groupMembershipsHandler,
  groupsHandler,
  integrationMappingsHandler,
  invitesHandler,
  legalHoldPoliciesHandler,
  legalHoldPolicyAssignmentsHandler,
  metadataCascadePoliciesHandler,
  metadataQueriesHandler,
  metadataTaxonomiesHandler,
  metadataTemplatesHandler,
  oauth2Handler,
  recentItemsHandler,
  retentionPoliciesHandler,
  retentionPolicyAssignmentsHandler,
  searchHandler,
  sharedItemsHandler,
  sharedItemsAppItemsHandler,
  sharedItemsFoldersHandler,
  sharedItemsWebLinksHandler,
  shieldInformationBarrierReportsHandler,
  shieldInformationBarrierSegmentMembersHandler,
  shieldInformationBarrierSegmentRestrictionsHandler,
  shieldInformationBarrierSegmentsHandler,
  shieldInformationBarriersHandler,
  signRequestsHandler,
  signTemplatesHandler,
  skillInvocationsHandler,
  storagePoliciesHandler,
  storagePolicyAssignmentsHandler,
  taskAssignmentsHandler,
  tasksHandler,
  termsOfServiceUserStatusesHandler,
  termsOfServicesHandler,
  usersHandler,
  webLinksHandler,
  webhooksHandler,
  workflowsHandler,
  zipDownloadsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', aiHandler)
  .route('/', aiAgentDefaultHandler)
  .route('/', aiAgentsHandler)
  .route('/', authorizeHandler)
  .route('/', collaborationWhitelistEntriesHandler)
  .route('/', collaborationWhitelistExemptTargetsHandler)
  .route('/', collaborationsHandler)
  .route('/', collectionsHandler)
  .route('/', commentsHandler)
  .route('/', devicePinnersHandler)
  .route('/', enterprisesHandler)
  .route('/', eventsHandler)
  .route('/', fileRequestsHandler)
  .route('/', fileVersionLegalHoldsHandler)
  .route('/', fileVersionRetentionsHandler)
  .route('/', filesHandler)
  .route('/', folderLocksHandler)
  .route('/', foldersHandler)
  .route('/', groupMembershipsHandler)
  .route('/', groupsHandler)
  .route('/', integrationMappingsHandler)
  .route('/', invitesHandler)
  .route('/', legalHoldPoliciesHandler)
  .route('/', legalHoldPolicyAssignmentsHandler)
  .route('/', metadataCascadePoliciesHandler)
  .route('/', metadataQueriesHandler)
  .route('/', metadataTaxonomiesHandler)
  .route('/', metadataTemplatesHandler)
  .route('/', oauth2Handler)
  .route('/', recentItemsHandler)
  .route('/', retentionPoliciesHandler)
  .route('/', retentionPolicyAssignmentsHandler)
  .route('/', searchHandler)
  .route('/', sharedItemsHandler)
  .route('/', sharedItemsAppItemsHandler)
  .route('/', sharedItemsFoldersHandler)
  .route('/', sharedItemsWebLinksHandler)
  .route('/', shieldInformationBarrierReportsHandler)
  .route('/', shieldInformationBarrierSegmentMembersHandler)
  .route('/', shieldInformationBarrierSegmentRestrictionsHandler)
  .route('/', shieldInformationBarrierSegmentsHandler)
  .route('/', shieldInformationBarriersHandler)
  .route('/', signRequestsHandler)
  .route('/', signTemplatesHandler)
  .route('/', skillInvocationsHandler)
  .route('/', storagePoliciesHandler)
  .route('/', storagePolicyAssignmentsHandler)
  .route('/', taskAssignmentsHandler)
  .route('/', tasksHandler)
  .route('/', termsOfServiceUserStatusesHandler)
  .route('/', termsOfServicesHandler)
  .route('/', usersHandler)
  .route('/', webLinksHandler)
  .route('/', webhooksHandler)
  .route('/', workflowsHandler)
  .route('/', zipDownloadsHandler)

export default app
