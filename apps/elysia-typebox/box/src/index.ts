import { Elysia } from 'elysia'
import { authorize } from './modules/authorize'
import { oauth2 } from './modules/oauth2'
import { files } from './modules/files'
import { fileRequests } from './modules/fileRequests'
import { folders } from './modules/folders'
import { folderLocks } from './modules/folderLocks'
import { metadataTemplates } from './modules/metadataTemplates'
import { metadataCascadePolicies } from './modules/metadataCascadePolicies'
import { metadataQueries } from './modules/metadataQueries'
import { comments } from './modules/comments'
import { collaborations } from './modules/collaborations'
import { search } from './modules/search'
import { tasks } from './modules/tasks'
import { taskAssignments } from './modules/taskAssignments'
import { sharedItems } from './modules/sharedItems'
import { sharedItemsFolders } from './modules/sharedItemsFolders'
import { webLinks } from './modules/webLinks'
import { sharedItemsWebLinks } from './modules/sharedItemsWebLinks'
import { sharedItemsAppItems } from './modules/sharedItemsAppItems'
import { users } from './modules/users'
import { invites } from './modules/invites'
import { groups } from './modules/groups'
import { groupMemberships } from './modules/groupMemberships'
import { webhooks } from './modules/webhooks'
import { skillInvocations } from './modules/skillInvocations'
import { events } from './modules/events'
import { collections } from './modules/collections'
import { recentItems } from './modules/recentItems'
import { retentionPolicies } from './modules/retentionPolicies'
import { retentionPolicyAssignments } from './modules/retentionPolicyAssignments'
import { legalHoldPolicies } from './modules/legalHoldPolicies'
import { legalHoldPolicyAssignments } from './modules/legalHoldPolicyAssignments'
import { fileVersionRetentions } from './modules/fileVersionRetentions'
import { fileVersionLegalHolds } from './modules/fileVersionLegalHolds'
import { shieldInformationBarriers } from './modules/shieldInformationBarriers'
import { shieldInformationBarrierReports } from './modules/shieldInformationBarrierReports'
import { shieldInformationBarrierSegments } from './modules/shieldInformationBarrierSegments'
import { shieldInformationBarrierSegmentMembers } from './modules/shieldInformationBarrierSegmentMembers'
import { shieldInformationBarrierSegmentRestrictions } from './modules/shieldInformationBarrierSegmentRestrictions'
import { devicePinners } from './modules/devicePinners'
import { enterprises } from './modules/enterprises'
import { termsOfServices } from './modules/termsOfServices'
import { termsOfServiceUserStatuses } from './modules/termsOfServiceUserStatuses'
import { collaborationWhitelistEntries } from './modules/collaborationWhitelistEntries'
import { collaborationWhitelistExemptTargets } from './modules/collaborationWhitelistExemptTargets'
import { storagePolicies } from './modules/storagePolicies'
import { storagePolicyAssignments } from './modules/storagePolicyAssignments'
import { zipDownloads } from './modules/zipDownloads'
import { signRequests } from './modules/signRequests'
import { workflows } from './modules/workflows'
import { signTemplates } from './modules/signTemplates'
import { integrationMappings } from './modules/integrationMappings'
import { ai } from './modules/ai'
import { aiAgentDefault } from './modules/aiAgentDefault'
import { aiAgents } from './modules/aiAgents'
import { metadataTaxonomies } from './modules/metadataTaxonomies'

export const app = new Elysia()
  .use(authorize)
  .use(oauth2)
  .use(files)
  .use(fileRequests)
  .use(folders)
  .use(folderLocks)
  .use(metadataTemplates)
  .use(metadataCascadePolicies)
  .use(metadataQueries)
  .use(comments)
  .use(collaborations)
  .use(search)
  .use(tasks)
  .use(taskAssignments)
  .use(sharedItems)
  .use(sharedItemsFolders)
  .use(webLinks)
  .use(sharedItemsWebLinks)
  .use(sharedItemsAppItems)
  .use(users)
  .use(invites)
  .use(groups)
  .use(groupMemberships)
  .use(webhooks)
  .use(skillInvocations)
  .use(events)
  .use(collections)
  .use(recentItems)
  .use(retentionPolicies)
  .use(retentionPolicyAssignments)
  .use(legalHoldPolicies)
  .use(legalHoldPolicyAssignments)
  .use(fileVersionRetentions)
  .use(fileVersionLegalHolds)
  .use(shieldInformationBarriers)
  .use(shieldInformationBarrierReports)
  .use(shieldInformationBarrierSegments)
  .use(shieldInformationBarrierSegmentMembers)
  .use(shieldInformationBarrierSegmentRestrictions)
  .use(devicePinners)
  .use(enterprises)
  .use(termsOfServices)
  .use(termsOfServiceUserStatuses)
  .use(collaborationWhitelistEntries)
  .use(collaborationWhitelistExemptTargets)
  .use(storagePolicies)
  .use(storagePolicyAssignments)
  .use(zipDownloads)
  .use(signRequests)
  .use(workflows)
  .use(signTemplates)
  .use(integrationMappings)
  .use(ai)
  .use(aiAgentDefault)
  .use(aiAgents)
  .use(metadataTaxonomies)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
