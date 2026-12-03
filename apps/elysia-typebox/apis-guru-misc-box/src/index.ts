import { Elysia } from 'elysia'
import { authorize } from './modules/authorize'
import { collaborationWhitelistEntries } from './modules/collaborationWhitelistEntries'
import { collaborationWhitelistExemptTargets } from './modules/collaborationWhitelistExemptTargets'
import { collaborations } from './modules/collaborations'
import { collections } from './modules/collections'
import { comments } from './modules/comments'
import { devicePinners } from './modules/devicePinners'
import { enterprises } from './modules/enterprises'
import { events } from './modules/events'
import { fileRequests } from './modules/fileRequests'
import { fileVersionLegalHolds } from './modules/fileVersionLegalHolds'
import { fileVersionRetentions } from './modules/fileVersionRetentions'
import { files } from './modules/files'
import { folderLocks } from './modules/folderLocks'
import { folders } from './modules/folders'
import { groupMemberships } from './modules/groupMemberships'
import { groups } from './modules/groups'
import { invites } from './modules/invites'
import { legalHoldPolicies } from './modules/legalHoldPolicies'
import { legalHoldPolicyAssignments } from './modules/legalHoldPolicyAssignments'
import { metadataCascadePolicies } from './modules/metadataCascadePolicies'
import { metadataQueries } from './modules/metadataQueries'
import { metadataQueryIndices } from './modules/metadataQueryIndices'
import { metadataTemplates } from './modules/metadataTemplates'
import { oauth2 } from './modules/oauth2'
import { recentItems } from './modules/recentItems'
import { retentionPolicies } from './modules/retentionPolicies'
import { retentionPolicyAssignments } from './modules/retentionPolicyAssignments'
import { search } from './modules/search'
import { sharedItems } from './modules/sharedItems'
import { sharedItemsFolders } from './modules/sharedItemsFolders'
import { sharedItemsWebLinks } from './modules/sharedItemsWebLinks'
import { shieldInformationBarrierReports } from './modules/shieldInformationBarrierReports'
import { shieldInformationBarrierSegmentMembers } from './modules/shieldInformationBarrierSegmentMembers'
import { shieldInformationBarrierSegmentRestrictions } from './modules/shieldInformationBarrierSegmentRestrictions'
import { shieldInformationBarrierSegments } from './modules/shieldInformationBarrierSegments'
import { shieldInformationBarriers } from './modules/shieldInformationBarriers'
import { signRequests } from './modules/signRequests'
import { skillInvocations } from './modules/skillInvocations'
import { storagePolicies } from './modules/storagePolicies'
import { storagePolicyAssignments } from './modules/storagePolicyAssignments'
import { taskAssignments } from './modules/taskAssignments'
import { tasks } from './modules/tasks'
import { termsOfServiceUserStatuses } from './modules/termsOfServiceUserStatuses'
import { termsOfServices } from './modules/termsOfServices'
import { users } from './modules/users'
import { webLinks } from './modules/webLinks'
import { webhooks } from './modules/webhooks'
import { workflows } from './modules/workflows'
import { zipDownloads } from './modules/zipDownloads'

export const app = new Elysia()
  .use(authorize)
  .use(collaborationWhitelistEntries)
  .use(collaborationWhitelistExemptTargets)
  .use(collaborations)
  .use(collections)
  .use(comments)
  .use(devicePinners)
  .use(enterprises)
  .use(events)
  .use(fileRequests)
  .use(fileVersionLegalHolds)
  .use(fileVersionRetentions)
  .use(files)
  .use(folderLocks)
  .use(folders)
  .use(groupMemberships)
  .use(groups)
  .use(invites)
  .use(legalHoldPolicies)
  .use(legalHoldPolicyAssignments)
  .use(metadataCascadePolicies)
  .use(metadataQueries)
  .use(metadataQueryIndices)
  .use(metadataTemplates)
  .use(oauth2)
  .use(recentItems)
  .use(retentionPolicies)
  .use(retentionPolicyAssignments)
  .use(search)
  .use(sharedItems)
  .use(sharedItemsFolders)
  .use(sharedItemsWebLinks)
  .use(shieldInformationBarrierReports)
  .use(shieldInformationBarrierSegmentMembers)
  .use(shieldInformationBarrierSegmentRestrictions)
  .use(shieldInformationBarrierSegments)
  .use(shieldInformationBarriers)
  .use(signRequests)
  .use(skillInvocations)
  .use(storagePolicies)
  .use(storagePolicyAssignments)
  .use(taskAssignments)
  .use(tasks)
  .use(termsOfServiceUserStatuses)
  .use(termsOfServices)
  .use(users)
  .use(webLinks)
  .use(webhooks)
  .use(workflows)
  .use(zipDownloads)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
