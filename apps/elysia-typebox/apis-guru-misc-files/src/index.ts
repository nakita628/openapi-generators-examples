import { Elysia } from 'elysia'
import { actionNotificationExportResults } from './modules/actionNotificationExportResults'
import { actionNotificationExports } from './modules/actionNotificationExports'
import { actionWebhookFailures } from './modules/actionWebhookFailures'
import { apiKey } from './modules/apiKey'
import { apiKeys } from './modules/apiKeys'
import { apps } from './modules/apps'
import { as2IncomingMessages } from './modules/as2IncomingMessages'
import { as2OutgoingMessages } from './modules/as2OutgoingMessages'
import { as2Partners } from './modules/as2Partners'
import { as2Stations } from './modules/as2Stations'
import { automationRuns } from './modules/automationRuns'
import { automations } from './modules/automations'
import { bandwidthSnapshots } from './modules/bandwidthSnapshots'
import { behaviors } from './modules/behaviors'
import { bundleDownloads } from './modules/bundleDownloads'
import { bundleNotifications } from './modules/bundleNotifications'
import { bundleRecipients } from './modules/bundleRecipients'
import { bundleRegistrations } from './modules/bundleRegistrations'
import { bundles } from './modules/bundles'
import { clickwraps } from './modules/clickwraps'
import { dnsRecords } from './modules/dnsRecords'
import { externalEvents } from './modules/externalEvents'
import { fileActions } from './modules/fileActions'
import { fileCommentReactions } from './modules/fileCommentReactions'
import { fileComments } from './modules/fileComments'
import { fileMigrations } from './modules/fileMigrations'
import { files } from './modules/files'
import { folders } from './modules/folders'
import { formFieldSets } from './modules/formFieldSets'
import { groupUsers } from './modules/groupUsers'
import { groups } from './modules/groups'
import { history } from './modules/history'
import { historyExportResults } from './modules/historyExportResults'
import { historyExports } from './modules/historyExports'
import { inboxRecipients } from './modules/inboxRecipients'
import { inboxRegistrations } from './modules/inboxRegistrations'
import { inboxUploads } from './modules/inboxUploads'
import { invoices } from './modules/invoices'
import { ipAddresses } from './modules/ipAddresses'
import { locks } from './modules/locks'
import { messageCommentReactions } from './modules/messageCommentReactions'
import { messageComments } from './modules/messageComments'
import { messageReactions } from './modules/messageReactions'
import { messages } from './modules/messages'
import { notifications } from './modules/notifications'
import { payments } from './modules/payments'
import { permissions } from './modules/permissions'
import { priorities } from './modules/priorities'
import { projects } from './modules/projects'
import { publicKeys } from './modules/publicKeys'
import { remoteBandwidthSnapshots } from './modules/remoteBandwidthSnapshots'
import { remoteServers } from './modules/remoteServers'
import { requests } from './modules/requests'
import { sessions } from './modules/sessions'
import { settingsChanges } from './modules/settingsChanges'
import { sftpHostKeys } from './modules/sftpHostKeys'
import { site } from './modules/site'
import { ssoStrategies } from './modules/ssoStrategies'
import { styles } from './modules/styles'
import { usageDailySnapshots } from './modules/usageDailySnapshots'
import { usageSnapshots } from './modules/usageSnapshots'
import { user } from './modules/user'
import { userCipherUses } from './modules/userCipherUses'
import { userRequests } from './modules/userRequests'
import { users } from './modules/users'
import { webhookTests } from './modules/webhookTests'

export const app = new Elysia()
  .use(actionNotificationExportResults)
  .use(actionNotificationExports)
  .use(actionWebhookFailures)
  .use(apiKey)
  .use(apiKeys)
  .use(apps)
  .use(as2IncomingMessages)
  .use(as2OutgoingMessages)
  .use(as2Partners)
  .use(as2Stations)
  .use(automationRuns)
  .use(automations)
  .use(bandwidthSnapshots)
  .use(behaviors)
  .use(bundleDownloads)
  .use(bundleNotifications)
  .use(bundleRecipients)
  .use(bundleRegistrations)
  .use(bundles)
  .use(clickwraps)
  .use(dnsRecords)
  .use(externalEvents)
  .use(fileActions)
  .use(fileCommentReactions)
  .use(fileComments)
  .use(fileMigrations)
  .use(files)
  .use(folders)
  .use(formFieldSets)
  .use(groupUsers)
  .use(groups)
  .use(history)
  .use(historyExportResults)
  .use(historyExports)
  .use(inboxRecipients)
  .use(inboxRegistrations)
  .use(inboxUploads)
  .use(invoices)
  .use(ipAddresses)
  .use(locks)
  .use(messageCommentReactions)
  .use(messageComments)
  .use(messageReactions)
  .use(messages)
  .use(notifications)
  .use(payments)
  .use(permissions)
  .use(priorities)
  .use(projects)
  .use(publicKeys)
  .use(remoteBandwidthSnapshots)
  .use(remoteServers)
  .use(requests)
  .use(sessions)
  .use(settingsChanges)
  .use(sftpHostKeys)
  .use(site)
  .use(ssoStrategies)
  .use(styles)
  .use(usageDailySnapshots)
  .use(usageSnapshots)
  .use(user)
  .use(userCipherUses)
  .use(userRequests)
  .use(users)
  .use(webhookTests)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
