import { initTRPC } from '@trpc/server'
import { authorizeRouter } from './authorize'
import { collaborationWhitelistEntriesRouter } from './collaboration-whitelist-entries'
import { collaborationWhitelistExemptTargetsRouter } from './collaboration-whitelist-exempt-targets'
import { collaborationsRouter } from './collaborations'
import { collectionsRouter } from './collections'
import { commentsRouter } from './comments'
import { devicePinnersRouter } from './device-pinners'
import { enterprisesRouter } from './enterprises'
import { eventsRouter } from './events'
import { fileRequestsRouter } from './file-requests'
import { fileVersionLegalHoldsRouter } from './file-version-legal-holds'
import { fileVersionRetentionsRouter } from './file-version-retentions'
import { filesRouter } from './files'
import { folderLocksRouter } from './folder-locks'
import { foldersRouter } from './folders'
import { groupMembershipsRouter } from './group-memberships'
import { groupsRouter } from './groups'
import { invitesRouter } from './invites'
import { legalHoldPoliciesRouter } from './legal-hold-policies'
import { legalHoldPolicyAssignmentsRouter } from './legal-hold-policy-assignments'
import { metadataCascadePoliciesRouter } from './metadata-cascade-policies'
import { metadataQueriesRouter } from './metadata-queries'
import { metadataQueryIndicesRouter } from './metadata-query-indices'
import { metadataTemplatesRouter } from './metadata-templates'
import { oauth2Router } from './oauth2'
import { recentItemsRouter } from './recent-items'
import { retentionPoliciesRouter } from './retention-policies'
import { retentionPolicyAssignmentsRouter } from './retention-policy-assignments'
import { searchRouter } from './search'
import { sharedItemsRouter } from './shared-items'
import { sharedItemsFoldersRouter } from './shared-items-folders'
import { sharedItemsWebLinksRouter } from './shared-items-web-links'
import { shieldInformationBarrierReportsRouter } from './shield-information-barrier-reports'
import { shieldInformationBarrierSegmentMembersRouter } from './shield-information-barrier-segment-members'
import { shieldInformationBarrierSegmentRestrictionsRouter } from './shield-information-barrier-segment-restrictions'
import { shieldInformationBarrierSegmentsRouter } from './shield-information-barrier-segments'
import { shieldInformationBarriersRouter } from './shield-information-barriers'
import { signRequestsRouter } from './sign-requests'
import { skillInvocationsRouter } from './skill-invocations'
import { storagePoliciesRouter } from './storage-policies'
import { storagePolicyAssignmentsRouter } from './storage-policy-assignments'
import { taskAssignmentsRouter } from './task-assignments'
import { tasksRouter } from './tasks'
import { termsOfServiceUserStatusesRouter } from './terms-of-service-user-statuses'
import { termsOfServicesRouter } from './terms-of-services'
import { usersRouter } from './users'
import { webLinksRouter } from './web-links'
import { webhooksRouter } from './webhooks'
import { workflowsRouter } from './workflows'
import { zipDownloadsRouter } from './zip-downloads'

const t = initTRPC.create()

export const appRouter = t.router({
  authorize: authorizeRouter,
  collaborationWhitelistEntries: collaborationWhitelistEntriesRouter,
  collaborationWhitelistExemptTargets: collaborationWhitelistExemptTargetsRouter,
  collaborations: collaborationsRouter,
  collections: collectionsRouter,
  comments: commentsRouter,
  devicePinners: devicePinnersRouter,
  enterprises: enterprisesRouter,
  events: eventsRouter,
  fileRequests: fileRequestsRouter,
  fileVersionLegalHolds: fileVersionLegalHoldsRouter,
  fileVersionRetentions: fileVersionRetentionsRouter,
  files: filesRouter,
  folderLocks: folderLocksRouter,
  folders: foldersRouter,
  groupMemberships: groupMembershipsRouter,
  groups: groupsRouter,
  invites: invitesRouter,
  legalHoldPolicies: legalHoldPoliciesRouter,
  legalHoldPolicyAssignments: legalHoldPolicyAssignmentsRouter,
  metadataCascadePolicies: metadataCascadePoliciesRouter,
  metadataQueries: metadataQueriesRouter,
  metadataQueryIndices: metadataQueryIndicesRouter,
  metadataTemplates: metadataTemplatesRouter,
  oauth2: oauth2Router,
  recentItems: recentItemsRouter,
  retentionPolicies: retentionPoliciesRouter,
  retentionPolicyAssignments: retentionPolicyAssignmentsRouter,
  search: searchRouter,
  sharedItems: sharedItemsRouter,
  sharedItemsFolders: sharedItemsFoldersRouter,
  sharedItemsWebLinks: sharedItemsWebLinksRouter,
  shieldInformationBarrierReports: shieldInformationBarrierReportsRouter,
  shieldInformationBarrierSegmentMembers: shieldInformationBarrierSegmentMembersRouter,
  shieldInformationBarrierSegmentRestrictions: shieldInformationBarrierSegmentRestrictionsRouter,
  shieldInformationBarrierSegments: shieldInformationBarrierSegmentsRouter,
  shieldInformationBarriers: shieldInformationBarriersRouter,
  signRequests: signRequestsRouter,
  skillInvocations: skillInvocationsRouter,
  storagePolicies: storagePoliciesRouter,
  storagePolicyAssignments: storagePolicyAssignmentsRouter,
  taskAssignments: taskAssignmentsRouter,
  tasks: tasksRouter,
  termsOfServiceUserStatuses: termsOfServiceUserStatusesRouter,
  termsOfServices: termsOfServicesRouter,
  users: usersRouter,
  webLinks: webLinksRouter,
  webhooks: webhooksRouter,
  workflows: workflowsRouter,
  zipDownloads: zipDownloadsRouter,
})
